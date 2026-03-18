const addtasks = document.getElementById('addt');
const list = document.querySelector('.tasks');

function addtask()
{
    if (addtasks.value == '')
    {
        alert("you should enter a one value at least");
    }
    else
    {
        let li = document.createElement('li');
        li.innerHTML = addtasks.value;
        list.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML = "\u00d7";
        li.appendChild(span); 
    }
    addtasks.value = '';
    savedata()
}

list.addEventListener('click', (e) => 
{
if (e.target.tagName == 'LI')
{
    e.target.classList.toggle('checked');
    savedata()
}
else if(e.target.tagName == 'SPAN')
    {
        e.target.parentElement.remove();
        savedata()
    }
}, false);

function savedata()
{
localStorage.setItem('data',list.innerHTML);
}
function showdata()
{
list.innerHTML = localStorage.getItem('data');
}
showdata();
