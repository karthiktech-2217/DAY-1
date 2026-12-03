import { useState } from 'react';

// ============================================================================
// DAY 2 • MODULE 05 — STUDENT WORKSPACE SOLUTION
// Scenario: Semester Exam Prep Checklist (Card Grid + Pill Filters + Stable Keys)
// ============================================================================

interface ExamTask {
  id: string;
  subject: string;
  topic: string;
  priority: 'HIGH' | 'MEDIUM';
  done: boolean;
}

type FilterTab = 'ALL' | 'PENDING' | 'DONE';

const INITIAL_TASKS: ExamTask[] = [
  {
    id: 'exam-01',
    subject: 'Data Structures',
    topic: 'AVL Trees & Graph Traversals (BFS/DFS)',
    priority: 'HIGH',
    done: false
  },
  {
    id: 'exam-02',
    subject: 'Operating Systems',
    topic: 'Deadlock Prevention & Banker Algorithm',
    priority: 'HIGH',
    done: true
  },
  {
    id: 'exam-03',
    subject: 'Web Technologies',
    topic: 'React Hooks, Virtual DOM & TypeScript Props',
    priority: 'MEDIUM',
    done: false
  },
  {
    id: 'exam-04',
    subject: 'DBMS',
    topic: 'Normalization (1NF to BCNF) & SQL Joins',
    priority: 'MEDIUM',
    done: true
  }
];

const FILTER_TABS: FilterTab[] = ['ALL', 'PENDING', 'DONE'];

export function Mod05_StudentWorkspace() {
  const [tasks, setTasks] = useState<ExamTask[]>(INITIAL_TASKS);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<FilterTab>('ALL');

  // Derived filtered list (Never mutates original `tasks` array)
  const filteredTasks = tasks.filter((task) => {
    const query = searchQuery.toLowerCase();
    const matchesText =
      task.subject.toLowerCase().includes(query) ||
      task.topic.toLowerCase().includes(query);

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'PENDING' && !task.done) ||
      (statusFilter === 'DONE' && task.done);

    return matchesText && matchesStatus;
  });

  const completedCount = tasks.filter((t) => t.done).length;

  const toggleDone = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const handleReset = () => {
    setTasks(INITIAL_TASKS);
    setSearchQuery('');
    setStatusFilter('ALL');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Top Study Tracker Banner */}
      <div
        style={{
          background: 'linear-gradient(135deg, #312e81 0%, #4c1d95 100%)',
          color: '#ffffff',
          borderRadius: '14px',
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div>
          <div
            style={{
              fontSize: '11px',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: '#c4b5fd',
              textTransform: 'uppercase'
            }}
          >
            🎓 SJBIT Semester Exam Sprint
          </div>
          <div style={{ fontSize: '20px', fontWeight: 800, marginTop: '2px' }}>
            Revision Checklist &amp; Topic Tracker
          </div>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.14)',
            padding: '8px 14px',
            borderRadius: '10px',
            textAlign: 'right'
          }}
        >
          <div style={{ fontSize: '11px', color: '#ddd6fe' }}>Syllabus Progress</div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#6ee7b7' }}>
            {completedCount} / {tasks.length} Completed
          </div>
        </div>
      </div>

      {/* Search Bar & Segmented Pill Controls */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          alignItems: 'center',
          backgroundColor: '#f1f5f9',
          padding: '10px',
          borderRadius: '12px'
        }}
      >
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Filter by subject or topic..."
          style={{
            flex: 1,
            minWidth: '210px',
            padding: '9px 14px',
            borderRadius: '999px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            fontSize: '13.5px',
            outline: 'none'
          }}
        />

        {/* Pill Filter Group */}
        <div
          style={{
            display: 'flex',
            backgroundColor: '#e2e8f0',
            padding: '3px',
            borderRadius: '999px',
            gap: '2px'
          }}
        >
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              style={{
                padding: '6px 14px',
                borderRadius: '999px',
                border: 'none',
                backgroundColor: statusFilter === tab ? '#4f46e5' : 'transparent',
                color: statusFilter === tab ? '#ffffff' : '#475569',
                fontWeight: 700,
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleReset}
          style={{
            padding: '7px 14px',
            borderRadius: '999px',
            border: '1px solid #cbd5e1',
            backgroundColor: '#ffffff',
            color: '#334155',
            fontWeight: 700,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          ↺ Reset
        </button>
      </div>

      {/* Conditional Rendering: Empty State vs 2-Column Card Grid */}
      {filteredTasks.length === 0 ? (
        <div
          style={{
            padding: '32px 20px',
            textAlign: 'center',
            backgroundColor: '#faf5ff',
            border: '2px dashed #c084fc',
            borderRadius: '14px',
            color: '#6b21a8'
          }}
        >
          <div style={{ fontSize: '26px', marginBottom: '6px' }}>🗂️</div>
          <div style={{ fontWeight: 800, fontSize: '15px' }}>
            No topics found for &quot;{searchQuery || 'this filter'}&quot; ({statusFilter})
          </div>
          <div style={{ fontSize: '13px', color: '#7e22ce', marginTop: '4px' }}>
            Try switching filter tabs or click Reset to restore your revision list.
          </div>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '12px'
          }}
        >
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              style={{
                backgroundColor: task.done ? '#f8fafc' : '#ffffff',
                border: '1px solid #e2e8f0',
                borderLeft: `5px solid ${task.done ? '#10b981' : '#f59e0b'}`,
                borderRadius: '12px',
                padding: '14px 16px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
                boxShadow: '0 2px 6px rgba(15, 23, 42, 0.04)'
              }}
            >
              <div>
                {/* Top Badges */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '6px'
                  }}
                >
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      padding: '2px 8px',
                      borderRadius: '6px',
                      backgroundColor: '#eef2ff',
                      color: '#4338ca'
                    }}
                  >
                    {task.subject}
                  </span>
                  <span
                    style={{
                      fontSize: '11px',
                      fontWeight: 800,
                      color: task.done ? '#059669' : '#d97706'
                    }}
                  >
                    {task.done ? '✓ DONE' : `⏳ ${task.priority}`}
                  </span>
                </div>

                {/* Topic Title */}
                <div
                  style={{
                    fontSize: '14px',
                    fontWeight: 700,
                    color: task.done ? '#64748b' : '#0f172a',
                    textDecoration: task.done ? 'line-through' : 'none'
                  }}
                >
                  {task.topic}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  borderTop: '1px solid #f1f5f9',
                  paddingTop: '10px'
                }}
              >
                <button
                  type="button"
                  onClick={() => toggleDone(task.id)}
                  style={{
                    flex: 1,
                    padding: '6px 10px',
                    borderRadius: '7px',
                    border: 'none',
                    backgroundColor: task.done ? '#e2e8f0' : '#10b981',
                    color: task.done ? '#334155' : '#ffffff',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {task.done ? '↩ Undo' : '✓ Mark Done'}
                </button>
                <button
                  type="button"
                  onClick={() => deleteTask(task.id)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: '7px',
                    border: '1px solid #fecaca',
                    backgroundColor: '#fef2f2',
                    color: '#dc2626',
                    fontSize: '12px',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}