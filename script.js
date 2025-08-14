const inputValue = document.getElementById('input-value');
const pendingTasks = document.querySelector('.pending-tasks');

inputValue.addEventListener('keyup',(e)=>{
  if(e.key == 'Enter'){

    if(inputValue.value.trim().length !== 0){
        let inputVal = inputValue.value.trim()
    let listLi = document.createElement('li')
    listLi.classList.add('list')
    
    let taskText = document.createElement('h5')
    taskText.classList.add('text')
    taskText.innerText = inputVal
    inputValue.value = ''
    
    let deleteBtn = document.createElement('button')
    deleteBtn.classList.add('button')
    deleteBtn.innerHTML = '<i class="ri-delete-bin-6-line"></i>'
    
    listLi.appendChild(taskText)
    listLi.appendChild(deleteBtn)
    document.querySelector('.todoLists').appendChild(listLi)
    
    
    listLi.addEventListener('click',()=>{
      taskText.classList.toggle('check-tasks')
      let taskCounter = document.querySelector('.pending-num')
      let checkNumber = document.querySelectorAll('.check-tasks').length

      if(checkNumber < 1){
        taskCounter.innerHTML = 'no'
      }else{
        taskCounter.innerHTML = checkNumber
      }

      console.log(checkNumber);
      
      
    })
    
    deleteBtn.addEventListener('click',()=>{
      listLi.remove()
    })
    saveTasks();
    }else{
    alert('coloque uma tarefa válida')
    inputValue.value = ''
  }

    
  }
    
  
})

const deleteAll = document.querySelector('.clear-button')
    deleteAll.addEventListener('click',()=>{
      const listCard = document.querySelector('.todoLists')
      listCard.innerHTML = ''
})

