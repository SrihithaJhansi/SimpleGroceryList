document.addEventListener('DOMContentLoaded', function() {
    const groceryInput = document.getElementById('groceryInput');
    const addBtn = document.getElementById('addBtn');
    const groceryList = document.getElementById('groceryList');
    const clearAllBtn = document.getElementById('clearAll');

    loadItems();

    addBtn.addEventListener('click', addItem);
    groceryInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addItem();
    });

    clearAllBtn.addEventListener('click', clearAll);

    function addItem() {
        const itemText = groceryInput.value.trim();
        if (itemText === '') return;
        const li = document.createElement('li');
        const checkbox = document.createElement('input');
        checkbox.setAttribute('type', 'checkbox');
        checkbox.addEventListener('change', toggleComplete);
        const textSpan = document.createElement('span');
        textSpan.textContent = itemText;
        const timestamp = document.createElement('span');
        timestamp.className = 'timestamp';
        timestamp.textContent = formatDate(new Date());
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', deleteItem);
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(timestamp);
        li.appendChild(deleteBtn);
        groceryList.appendChild(li);
        groceryInput.value = '';
        saveItems();
    }

    function toggleComplete(e) {
        const li = e.target.parentElement;
        li.classList.toggle('completed');
        saveItems();
    }

    function deleteItem(e) {
        const li = e.target.parentElement;
        li.remove();
        saveItems();
    }

    function clearAll() {
        while (groceryList.firstChild) {
            groceryList.removeChild(groceryList.firstChild);
        }
        saveItems();
    }

    function saveItems() {
        const items = [];
        document.querySelectorAll('#groceryList li').forEach(li => {
            items.push({
                text: li.querySelector('span').textContent,
                completed: li.classList.contains('completed'),
                timestamp: li.querySelector('.timestamp').textContent
            });
        });
        localStorage.setItem('groceryItems', JSON.stringify(items));
    }

    function loadItems() {
        const savedItems = localStorage.getItem('groceryItems');
        if (!savedItems) return;

        JSON.parse(savedItems).forEach(item => {
            const li = document.createElement('li');
            if (item.completed) li.classList.add('completed');

            const checkbox = document.createElement('input');
            checkbox.setAttribute('type', 'checkbox');
            checkbox.checked = item.completed;
            checkbox.addEventListener('change', toggleComplete);

            const textSpan = document.createElement('span');
            textSpan.textContent = item.text;

            const timestamp = document.createElement('span');
            timestamp.className = 'timestamp';
            timestamp.textContent = item.timestamp;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.addEventListener('click', deleteItem);

            li.appendChild(checkbox);
            li.appendChild(textSpan);
            li.appendChild(timestamp);
            li.appendChild(deleteBtn);
            groceryList.appendChild(li);
        });
    }

    function formatDate(date) {
        return date.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit'
            }) +
            ' • ' +
            date.toLocaleDateString([], {
                month: 'short',
                day: 'numeric'
            });
    }
});