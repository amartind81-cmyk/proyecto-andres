    const taskInput = document.getElementById('taskInput');
    const taskList = document.getElementById('taskList');
    const emptyMessage = document.getElementById('emptyMessage');
    const totalTasks = document.getElementById('totalTasks');
    const completedTasks = document.getElementById('completedTasks');
    const taskCounter = document.getElementById('taskCounter');

    let filter = 'all';

    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    function saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function updateStats() {
      const completed = tasks.filter(task => task.completed).length;
      const pending = tasks.length - completed;

      totalTasks.textContent = tasks.length;
      completedTasks.textContent = completed;
      taskCounter.textContent = `${pending} tareas pendientes`;
    }

    function renderTasks() {
      taskList.innerHTML = '';

      let filteredTasks = tasks;

      if (filter === 'pending') {
        filteredTasks = tasks.filter(task => !task.completed);
      }

      if (filter === 'completed') {
        filteredTasks = tasks.filter(task => task.completed);
      }

      if (filteredTasks.length === 0) {
        emptyMessage.style.display = 'block';
      } else {
        emptyMessage.style.display = 'none';
      }

      filteredTasks.forEach((task) => {
        const index = tasks.indexOf(task);

        const taskElement = document.createElement('div');
        taskElement.className = `task ${task.completed ? 'completed' : ''}`;

        taskElement.innerHTML = `
          <div class="task-left">
            <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="toggleTask(${index})">
            <span class="task-text">${task.text}</span>
          </div>

          <div class="task-actions">
            <button class="icon-btn edit-btn" onclick="editTask(${index})">✏</button>
            <button class="icon-btn delete-btn" onclick="deleteTask(${index})">🗑</button>
          </div>
        `;

        taskList.appendChild(taskElement);
      });

      updateStats();
    }

    function addTask() {
      const text = taskInput.value.trim();

      if (!text) {
        alert('Escribe una tarea válida');
        return;
      }

      tasks.unshift({
        text,
        completed: false,
        createdAt: Date.now()
      });

      taskInput.value = '';
      saveTasks();
      renderTasks();
    }

    function toggleTask(index) {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }

    function editTask(index) {
      const newText = prompt('Editar tarea:', tasks[index].text);

      if (newText !== null && newText.trim() !== '') {
        tasks[index].text = newText.trim();
        saveTasks();
        renderTasks();
      }
    }

    function clearCompleted() {
      tasks = tasks.filter(task => !task.completed);
      saveTasks();
      renderTasks();
    }

    function setFilter(type, button) {
      filter = type;

      document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
      });

      button.classList.add('active');

      renderTasks();
    }

    taskInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        addTask();
      }
    });

    renderTasks();