dataTask = []
let idTask = 1

const addTask = (nameTask, dateTask, priorTask) => {
    const today = new Date()
    const todayTask = today.toISOString().split('T')[0]
    dataTask = [
        ...dataTask,
        {
            idList : idTask ++,
            nameList : nameTask,
            todayList : todayTask,
            dateList : dateTask, 
            priorList : priorTask,
            isCompleted : false,
            overdueStatus : 'Update after checkbox'
        
        }
    ]
}

const formatTanggalSingkat = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('id-ID', {
        weekday : 'long',
        day : '2-digit',
        month : 'long',
        year : 'numeric'
    })
}

const showList = () => {
    const containerBox = document.getElementById('containerList')
    containerBox.innerHTML = ''
    if (dataTask.length === 0) {
        const containerText = document.createElement('p')
        containerText.textContent = 'Tidak ada Task'
        containerBox.appendChild(containerText)

    } else {
        const table = document.createElement('table')
        table.classList.add('content-table')
        const headerRow = document.createElement('tr')
        const header = ['Done', 'Task Title', 'Created At', 'Deadline',
            'Importance','Overdue','Action'
        ]
        header.forEach(headerText => {
            const th =document.createElement('th')
            th.textContent = headerText
            headerRow.appendChild(th)
        })
        table.appendChild(headerRow)

        dataTask.forEach((task) => {
            const row = document.createElement('tr')
            const tdCheckbox = document.createElement('td')
            const checkbox = document.createElement('input')
            checkbox.type = 'checkbox'
            checkbox.checked = task.isCompleted

            checkbox.addEventListener('change', () => {
                task.isCompleted = checkbox.checked
                if (checkbox.checked) {
                    const now = new Date().toISOString().split('T')[0]
                    task.overdueStatus = (now > task.dateList) ? 'Yes' : 'No'
                    showList()
                    showCompleted()
                } else {
                    task.overdueStatus = 'Update after checkbox'

                }
                showList()
                showCompleted()
            })
            tdCheckbox.appendChild(checkbox)
            row.appendChild(tdCheckbox)

            const tdName = document.createElement('td')
            tdName.textContent = task.nameList
            row.appendChild(tdName)

            const tdToday = document.createElement('td')
            tdToday.textContent = formatTanggalSingkat(task.todayList)
            row.appendChild(tdToday)

            const tdDate = document.createElement('td')
            tdDate.textContent = formatTanggalSingkat(task.dateList)
            row.appendChild(tdDate)

            const tdPrior = document.createElement('td')
            tdPrior.textContent = task.priorList
            if (task.priorList === 'High') {
                tdPrior.style.color = 'red'

            } else if ( task.priorList === 'Medium') {
                tdPrior.style.color = 'orange'
                
            } else {
                tdPrior.style.color = 'green'
            }
            row.appendChild(tdPrior)

            const tdOverdue = document.createElement('td')
            tdOverdue.textContent = task.overdueStatus
            row.appendChild(tdOverdue)

            const tdAction = document.createElement('td')

            const editButton = document.createElement('button')
            editButton.textContent = 'Edit'
            editButton.addEventListener('click', () => editTask(task.idList))

            const deleteButton = document.createElement('button')
            deleteButton.textContent = 'Delete'
            deleteButton.addEventListener('click', () => deleteTask(task.idList))

            if (task.isCompleted) {
                row.style.textDecoration = 'line-through'
                row.style.color = 'gray'
                editButton.disabled =  true
                // editButton.style.textDecoration = 'line-through'
                deleteButton.disabled = true
                // deleteButton.style.textDecoration = 'line-through'
            } 

            tdAction.appendChild(editButton)
            tdAction.appendChild(deleteButton)
            row.appendChild(tdAction)

            table.appendChild(row)
        })
        containerBox.appendChild(table)
    }
}

const deleteTask = (id) => {
    dataTask = dataTask.filter(item => item.idList !== id)
    showList()
}


document.getElementById('buttonDeleteAll').addEventListener('click', () => {
    dataTask = []
    showList()

})

const formTask = document.getElementById('formList')
formTask.addEventListener('submit', (paramForm) => {
    paramForm.preventDefault()
})

let isEditMode = false
let currentEditId = null

const editTask = (id) => {
    const taskToEdit = dataTask.find(task => task.idList === id)
    if (!taskToEdit) return

    inputTask.value = taskToEdit.nameList
    dueTask.value = taskToEdit.dateList
    selectTask.value = taskToEdit.priorList

    isEditMode = true
    currentEditId = id
    addButton.textContent = 'Update Task'
}

const addButton = document.getElementById('buttonAddList')
addButton.addEventListener('click', () => {
    handlingTask()
})


const inputTask = document.getElementById('inputList')
const dueTask = document.getElementById('dueList')
const selectTask = document.getElementById('selectList')
const alertTask = document.getElementById('alertList')

const handlingTask = () => {
    if (inputTask.value === '') {
        const errorList = document.createElement('p')
        errorList.textContent = 'Task title harus di isi'
        errorList.style.color = 'red'
        errorList.id = 'errorList'
        alertTask.replaceChildren(errorList)

    } else {
        if (isEditMode) {
            dataTask = dataTask.map(task => {
                if (task.idList === currentEditId) {
                    return {
                        ...task,
                        nameList : inputTask.value,
                        dateList : dueTask.value,
                        priorList : selectTask.value
                    }
                }
                return task
            })
            isEditMode = false
            currentEditId = null
            addButton.textContent = 'Add Task'

        } else {
            addTask(inputTask.value, dueTask.value, selectTask.value)
        }
        showList()
        formTask.reset()
        document.getElementById('errorList')?.remove()
    }
}

const showCompleted = () => {
    const completedBox = document.getElementById('completedList')
    if (!completedBox) return
    completedBox.innerHTML = ''

    const completedTask = dataTask.filter(task => task.isCompleted)

    if (completedTask.length === 0) {
        const noTask = document.createElement('p')
        noTask.textContent = 'Belum ada task yang selesai'
        completedBox.appendChild(noTask)

    } else {
        const table = document.createElement('table')
        table.classList.add('content-table')
        const headerRow = document.createElement('tr')
        const header = ['Task Title', 'Created At', 'Deadline',
            'Importance','Overdue'
        ]
        header.forEach(headerText => {
            const th =document.createElement('th')
            th.textContent = headerText
            headerRow.appendChild(th)
        })
        table.appendChild(headerRow)

        completedTask.forEach( (task) => {
            const row = document.createElement('tr')

            const tdName = document.createElement('td')
            tdName.textContent = task.nameList
            row.appendChild(tdName)

            const tdToday = document.createElement('td')
            tdToday.textContent = formatTanggalSingkat(task.todayList)
            row.appendChild(tdToday)

            const tdDate = document.createElement('td')
            tdDate.textContent = formatTanggalSingkat(task.dateList)
            row.appendChild(tdDate)

            const tdPrior = document.createElement('td')
            tdPrior.textContent = task.priorList
            if (task.priorList === 'High') {
                tdPrior.style.color = 'red'

            } else if ( task.priorList === 'Medium') {
                tdPrior.style.color = 'orange'
                
            } else {
                tdPrior.style.color = 'green'
            }
            row.appendChild(tdPrior)

            const tdOverdue = document.createElement('td')
            tdOverdue.textContent = task.overdueStatus
            row.appendChild(tdOverdue)

            table.appendChild(row)
        })
        completedBox.appendChild(table)
    }
}

const filterByDate = (dateString) => {
    const containerBox = document.getElementById('containerList')
    containerBox.innerHTML = ''

    const filteredTask = dataTask.filter( task => task.dateList === dateString)

    if (filteredTask.length === 0) {
        const msg = document.createElement('p')
        msg.textContent = 'Tidak ada Task'
        containerBox.appendChild(msg)

    } else {
        const table = document.createElement('table')
        table.classList.add('content-table')
        const headerRow = document.createElement('tr')
        const header = ['Done', 'Task Title', 'Created At', 'Deadline',
            'Importance','Overdue','Action'
        ]
        header.forEach(headerText => {
            const th =document.createElement('th')
            th.textContent = headerText
            headerRow.appendChild(th)
        })
        table.appendChild(headerRow)

        filteredTask.forEach( task => {
            const row = document.createElement('tr')
            const tdCheckbox = document.createElement('td')
            const checkbox = document.createElement('input')
            checkbox.type = 'checkbox'
            checkbox.checked = task.isCompleted

            checkbox.addEventListener('change', () => {
                task.isCompleted = checkbox.checked
                if (checkbox.checked) {
                    const now = new Date().toISOString().split('T')[0]
                    task.overdueStatus = (now > task.dateList) ? 'Yes' : 'No'
                } else {
                    task.overdueStatus = 'Update after checkbox'

                }
                filterByDate(currentFilteredDate)
                showCompleted()
            })
            tdCheckbox.appendChild(checkbox)
            row.appendChild(tdCheckbox)

            const tdName = document.createElement('td')
            tdName.textContent = task.nameList
            row.appendChild(tdName)

            const tdToday = document.createElement('td')
            tdToday.textContent = formatTanggalSingkat(task.todayList)
            row.appendChild(tdToday)

            const tdDate = document.createElement('td')
            tdDate.textContent = formatTanggalSingkat(task.dateList)
            row.appendChild(tdDate)

            const tdPrior = document.createElement('td')
            tdPrior.textContent = task.priorList
                        if (task.priorList === 'High') {
                tdPrior.style.color = 'red'

            } else if ( task.priorList === 'Medium') {
                tdPrior.style.color = 'orange'
                
            } else {
                tdPrior.style.color = 'green'
            }
            row.appendChild(tdPrior)

            const tdOverdue = document.createElement('td')
            tdOverdue.textContent = task.overdueStatus
            row.appendChild(tdOverdue)

            const tdAction = document.createElement('td')

            const editButton = document.createElement('button')
            editButton.textContent = 'Edit'
            editButton.addEventListener('click', () => editTask(task.idList))

            const deleteButton = document.createElement('button')
            deleteButton.textContent = 'Delete'
            deleteButton.addEventListener('click', () => deleteTask(task.idList))

            if (task.isCompleted) {
                row.style.textDecoration = 'line-through'
                row.style.color = 'gray'
                editButton.disabled =  true
                deleteButton.disabled = true
            } 

            tdAction.appendChild(editButton)
            tdAction.appendChild(deleteButton)
            row.appendChild(tdAction)

            table.appendChild(row)
        })
        containerBox.appendChild(table)
    }
}

let currentFilteredDate = null
document.getElementById('filterButton').addEventListener('click', () => {
    const selectedDate = document.getElementById('filterDate').value
    currentFilteredDate = selectedDate
    filterByDate(selectedDate)

})

document.getElementById('resetFilter').addEventListener('click', () => {
    const inputDate = document.getElementById('filterDate')
    inputDate.value = ''
    currentFilteredDate = null 
    showList()

})

showList()
showCompleted()

function formatJamSaja(dateObj) {
    return dateObj.toLocaleTimeString('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    }).replace(/\./g, ' : ');        
}

function formatTanggalSaja(dateObj) {
    return dateObj.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });        
}        

document.getElementById('defaultDate').textContent = formatTanggalSaja(new Date());

setInterval(() => {
    document.getElementById('defaultTime').textContent = formatJamSaja(new Date());
}, 1000);        

