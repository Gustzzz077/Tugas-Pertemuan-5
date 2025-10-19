const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');


addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Tulis dulu tugasnya!');
    return;
  }

  const li = document.createElement('li');
  li.textContent = taskText;


  li.addEventListener('click', () => {
    li.classList.toggle('completed');
  });


  const delBtn = document.createElement('button');
  delBtn.textContent = 'Hapus';
  delBtn.classList.add('delete');
  delBtn.addEventListener('click', (e) => {
    e.stopPropagation(); 
    li.remove();
  });

  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = ''; 
});
