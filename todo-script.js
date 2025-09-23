class TodoApp {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.editingTaskId = null;
        this.deletingTaskId = null;

        this.initializeElements();
        this.setupEventListeners();
        this.loadTasks();
        this.updateStats();
        this.renderTasks();
    }

    initializeElements() {
        // Form elements
        this.addTaskForm = document.getElementById('addTaskForm');
        this.taskInput = document.getElementById('taskInput');

        // Filter elements
        this.filterTabs = document.querySelectorAll('.filter-tab');
        this.clearCompletedBtn = document.getElementById('clearCompleted');

        // Task list elements
        this.tasksList = document.getElementById('tasksList');
        this.emptyState = document.getElementById('emptyState');

        // Stats elements
        this.totalTasksElement = document.getElementById('totalTasks');
        this.completedTasksElement = document.getElementById('completedTasks');

        // Modal elements
        this.editModal = document.getElementById('editModal');
        this.editTaskForm = document.getElementById('editTaskForm');
        this.editTaskInput = document.getElementById('editTaskInput');
        this.closeModalBtn = document.getElementById('closeModal');
        this.cancelEditBtn = document.getElementById('cancelEdit');

        this.deleteModal = document.getElementById('deleteModal');
        this.closeDeleteModalBtn = document.getElementById('closeDeleteModal');
        this.cancelDeleteBtn = document.getElementById('cancelDelete');
        this.confirmDeleteBtn = document.getElementById('confirmDelete');

        // Notification element
        this.notification = document.getElementById('notification');
    }

    setupEventListeners() {
        // Add task form
        this.addTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTask();
        });

        // Filter tabs
        this.filterTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.setFilter(tab.dataset.filter);
            });
        });

        // Clear completed tasks
        this.clearCompletedBtn.addEventListener('click', () => {
            this.clearCompletedTasks();
        });

        // Edit modal events
        this.editTaskForm.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEditedTask();
        });

        this.closeModalBtn.addEventListener('click', () => {
            this.closeEditModal();
        });

        this.cancelEditBtn.addEventListener('click', () => {
            this.closeEditModal();
        });

        // Delete modal events
        this.closeDeleteModalBtn.addEventListener('click', () => {
            this.closeDeleteModal();
        });

        this.cancelDeleteBtn.addEventListener('click', () => {
            this.closeDeleteModal();
        });

        this.confirmDeleteBtn.addEventListener('click', () => {
            this.confirmDelete();
        });

        // Close modals on overlay click
        this.editModal.addEventListener('click', (e) => {
            if (e.target === this.editModal) {
                this.closeEditModal();
            }
        });

        this.deleteModal.addEventListener('click', (e) => {
            if (e.target === this.deleteModal) {
                this.closeDeleteModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeEditModal();
                this.closeDeleteModal();
            }
        });
    }

    // Local Storage Methods
    saveTasks() {
        try {
            localStorage.setItem('todoTasks', JSON.stringify(this.tasks));
        } catch (error) {
            this.showNotification('保存失败，请检查浏览器存储设置', 'error');
        }
    }

    loadTasks() {
        try {
            const savedTasks = localStorage.getItem('todoTasks');
            if (savedTasks) {
                this.tasks = JSON.parse(savedTasks);
            }
        } catch (error) {
            this.showNotification('加载数据失败，将使用默认设置', 'error');
            this.tasks = [];
        }
    }

    // Task Management Methods
    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    addTask() {
        const text = this.taskInput.value.trim();

        if (!text) {
            this.showNotification('请输入任务内容', 'warning');
            return;
        }

        const task = {
            id: this.generateId(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        this.tasks.unshift(task);
        this.taskInput.value = '';
        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.showNotification('任务添加成功！', 'success');

        // Add animation effect
        setTimeout(() => {
            const firstTask = this.tasksList.querySelector('.task-item');
            if (firstTask) {
                firstTask.style.animation = 'task-add 0.5s ease-out';
            }
        }, 10);
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            this.updateStats();
            this.renderTasks();

            const message = task.completed ? '任务已完成！' : '任务已标记为未完成';
            this.showNotification(message, 'success');
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            this.editingTaskId = id;
            this.editTaskInput.value = task.text;
            this.showEditModal();
        }
    }

    saveEditedTask() {
        const newText = this.editTaskInput.value.trim();

        if (!newText) {
            this.showNotification('请输入任务内容', 'warning');
            return;
        }

        const task = this.tasks.find(t => t.id === this.editingTaskId);
        if (task) {
            task.text = newText;
            task.updatedAt = new Date().toISOString();
            this.saveTasks();
            this.renderTasks();
            this.closeEditModal();
            this.showNotification('任务更新成功！', 'success');
        }
    }

    deleteTask(id) {
        this.deletingTaskId = id;
        this.showDeleteModal();
    }

    confirmDelete() {
        const taskIndex = this.tasks.findIndex(t => t.id === this.deletingTaskId);
        if (taskIndex !== -1) {
            this.tasks.splice(taskIndex, 1);
            this.saveTasks();
            this.updateStats();
            this.renderTasks();
            this.closeDeleteModal();
            this.showNotification('任务已删除', 'success');
        }
    }

    clearCompletedTasks() {
        const completedCount = this.tasks.filter(t => t.completed).length;

        if (completedCount === 0) {
            this.showNotification('没有已完成的任务需要清除', 'warning');
            return;
        }

        this.tasks = this.tasks.filter(t => !t.completed);
        this.saveTasks();
        this.updateStats();
        this.renderTasks();
        this.showNotification(`已清除 ${completedCount} 个已完成任务`, 'success');
    }

    // Filter Methods
    setFilter(filter) {
        this.currentFilter = filter;

        // Update active tab
        this.filterTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.filter === filter) {
                tab.classList.add('active');
            }
        });

        this.renderTasks();
    }

    getFilteredTasks() {
        switch (this.currentFilter) {
            case 'completed':
                return this.tasks.filter(t => t.completed);
            case 'pending':
                return this.tasks.filter(t => !t.completed);
            default:
                return this.tasks;
        }
    }

    // UI Update Methods
    updateStats() {
        const total = this.tasks.length;
        const completed = this.tasks.filter(t => t.completed).length;

        this.totalTasksElement.textContent = total;
        this.completedTasksElement.textContent = completed;

        // Animate number changes
        this.animateNumber(this.totalTasksElement);
        this.animateNumber(this.completedTasksElement);
    }

    animateNumber(element) {
        element.style.transform = 'scale(1.2)';
        setTimeout(() => {
            element.style.transform = 'scale(1)';
        }, 200);
    }

    renderTasks() {
        const filteredTasks = this.getFilteredTasks();

        if (filteredTasks.length === 0) {
            this.tasksList.innerHTML = '';
            this.emptyState.classList.remove('hidden');
            return;
        }

        this.emptyState.classList.add('hidden');

        const tasksHTML = filteredTasks.map(task => {
            const createdDate = new Date(task.createdAt).toLocaleDateString('zh-CN');
            return `
                <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="todoApp.toggleTask('${task.id}')">
                        ${task.completed ? '<i class="fas fa-check"></i>' : ''}
                    </div>
                    <div class="task-content">
                        <div class="task-text">${this.escapeHtml(task.text)}</div>
                        <div class="task-date">创建于 ${createdDate}</div>
                    </div>
                    <div class="task-actions">
                        <button class="task-action task-edit" onclick="todoApp.editTask('${task.id}')" title="编辑">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="task-action task-delete" onclick="todoApp.deleteTask('${task.id}')" title="删除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        this.tasksList.innerHTML = tasksHTML;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Modal Methods
    showEditModal() {
        this.editModal.classList.remove('hidden');
        this.editTaskInput.focus();
        this.editTaskInput.select();
    }

    closeEditModal() {
        this.editModal.classList.add('hidden');
        this.editingTaskId = null;
        this.editTaskInput.value = '';
    }

    showDeleteModal() {
        this.deleteModal.classList.remove('hidden');
    }

    closeDeleteModal() {
        this.deleteModal.classList.add('hidden');
        this.deletingTaskId = null;
    }

    // Notification Methods
    showNotification(message, type = 'success') {
        const iconMap = {
            success: 'fas fa-check-circle',
            error: 'fas fa-exclamation-circle',
            warning: 'fas fa-exclamation-triangle',
            info: 'fas fa-info-circle'
        };

        this.notification.className = `notification ${type}`;
        this.notification.querySelector('.notification-icon').className = `notification-icon ${iconMap[type]}`;
        this.notification.querySelector('.notification-message').textContent = message;

        this.notification.classList.remove('hidden');

        // Auto hide notification after 3 seconds
        setTimeout(() => {
            this.notification.classList.add('hidden');
        }, 3000);
    }

    // Utility Methods
    exportTasks() {
        const dataStr = JSON.stringify(this.tasks, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `todo-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();

        URL.revokeObjectURL(url);
        this.showNotification('任务数据已导出', 'success');
    }

    importTasks(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const importedTasks = JSON.parse(e.target.result);
                if (Array.isArray(importedTasks)) {
                    this.tasks = importedTasks;
                    this.saveTasks();
                    this.updateStats();
                    this.renderTasks();
                    this.showNotification('任务数据导入成功', 'success');
                } else {
                    throw new Error('Invalid data format');
                }
            } catch (error) {
                this.showNotification('导入失败，请检查文件格式', 'error');
            }
        };
        reader.readAsText(file);
    }

    // Keyboard shortcuts
    setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // Ctrl/Cmd + Enter to add task
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                if (document.activeElement === this.taskInput) {
                    this.addTask();
                }
            }
        });
    }

    // Search functionality
    searchTasks(query) {
        const filteredTasks = this.tasks.filter(task =>
            task.text.toLowerCase().includes(query.toLowerCase())
        );

        this.renderFilteredTasks(filteredTasks);
    }

    renderFilteredTasks(tasks) {
        if (tasks.length === 0) {
            this.tasksList.innerHTML = '<div class="empty-state"><h3>没有找到匹配的任务</h3></div>';
            return;
        }

        const tasksHTML = tasks.map(task => {
            const createdDate = new Date(task.createdAt).toLocaleDateString('zh-CN');
            return `
                <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
                    <div class="task-checkbox ${task.completed ? 'checked' : ''}" onclick="todoApp.toggleTask('${task.id}')">
                        ${task.completed ? '<i class="fas fa-check"></i>' : ''}
                    </div>
                    <div class="task-content">
                        <div class="task-text">${this.escapeHtml(task.text)}</div>
                        <div class="task-date">创建于 ${createdDate}</div>
                    </div>
                    <div class="task-actions">
                        <button class="task-action task-edit" onclick="todoApp.editTask('${task.id}')" title="编辑">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="task-action task-delete" onclick="todoApp.deleteTask('${task.id}')" title="删除">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        this.tasksList.innerHTML = tasksHTML;
    }
}

// CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes task-add {
        from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
        }
        to {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    .task-item {
        transition: all 0.3s ease;
    }

    .task-checkbox {
        transition: all 0.2s ease;
    }

    .stat-number {
        transition: transform 0.2s ease;
    }
`;
document.head.appendChild(style);

// Initialize the app
let todoApp;

document.addEventListener('DOMContentLoaded', () => {
    todoApp = new TodoApp();

    // Add some sample tasks for demo (remove in production)
    if (todoApp.tasks.length === 0) {
        const sampleTasks = [
            {
                id: todoApp.generateId(),
                text: '欢迎使用现代待办事项应用！',
                completed: false,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            },
            {
                id: todoApp.generateId(),
                text: '点击复选框标记任务完成',
                completed: true,
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                updatedAt: new Date().toISOString()
            }
        ];

        todoApp.tasks = sampleTasks;
        todoApp.saveTasks();
        todoApp.updateStats();
        todoApp.renderTasks();
    }
});

// Service Worker for offline functionality (optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}