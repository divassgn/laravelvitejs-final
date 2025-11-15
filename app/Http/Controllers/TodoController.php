<?php

namespace App\Http\Controllers;

use App\Models\Todo;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class TodoController extends Controller
{
    public function index(Request $request): Response
    {
        $userId = Auth::id();
        $search = trim((string) $request->query('search', ''));
        $status = $request->query('status', 'all');

        $query = Todo::where('user_id', $userId)
            ->when($search !== '', function ($q) use ($search) {
                // Postgres-friendly ILIKE; adjust to LIKE if needed on MySQL
                $q->where(function ($qq) use ($search) {
                    $qq->where('title', 'ILIKE', "%{$search}%")
                       ->orWhere('description', 'ILIKE', "%{$search}%");
                });
            })
            ->when($status === 'finished', fn ($q) => $q->where('is_finished', true))
            ->when($status === 'unfinished', fn ($q) => $q->where('is_finished', false))
            ->orderByDesc('created_at');

        $todos = $query->paginate(20)->withQueryString();

        return Inertia::render('app/TodosPage', [
            'todos' => $todos,
            'filters' => [
                'search' => $search,
                'status' => $status,
            ],
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255', 'unique:todos,title,NULL,id,user_id,' . Auth::id()],
            'description' => ['nullable', 'string'],
            'cover' => ['nullable', 'string'],
            'is_finished' => ['sometimes', 'boolean'],
        ]);

        $data['user_id'] = Auth::id();
        $data['is_finished'] = (bool)($data['is_finished'] ?? false);

        Todo::create($data);

        return redirect()->route('todos.index')->with('success', 'Todo created');
    }

    public function update(Request $request, Todo $todo): RedirectResponse
    {
        $this->ensureOwner($todo);

        $data = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255', 'unique:todos,title,' . $todo->id . ',id,user_id,' . Auth::id()],
            'description' => ['nullable', 'string'],
            'cover' => ['nullable', 'string'],
            'is_finished' => ['sometimes', 'boolean'],
        ]);

        $todo->fill($data);
        $todo->save();

        return redirect()->back()->with('success', 'Todo updated');
    }

    public function destroy(Todo $todo): RedirectResponse
    {
        $this->ensureOwner($todo);
        $todo->delete();
        return redirect()->back()->with('success', 'Todo deleted');
    }

    protected function ensureOwner(Todo $todo): void
    {
        if ($todo->user_id !== Auth::id()) {
            abort(403);
        }
    }
}
