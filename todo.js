document.getElementById('btn').addEventListener('click',function(e){
    e.preventDefault();
    
    let message = document.getElementById('info').value.trim();
    if(message === '') {
        alert('Please enter a task!');
        return;
    }
    
    let ele = document.createElement('li');
    let btn1 = document.createElement('button');
    let btn2 = document.createElement('button');
    let btn3 = document.createElement('button');

    ele.innerHTML = message;
    btn1.innerHTML = " Done";
    btn1.className = 'done-btn';
    btn2.innerHTML = " Delete";
    btn2.className = 'delete-btn';
    btn3.innerHTML = " Edit";
    btn3.className = 'edit-btn';

    let parent = document.querySelector('ul');
    parent.appendChild(ele);
    ele.appendChild(btn1);
    ele.appendChild(btn2);
    ele.appendChild(btn3);

    document.getElementById('info').value = '';

    btn1.addEventListener('click', function(){
        ele.style.color = "yellowgreen";
        ele.style.textDecoration = "line-through";
    });

    btn2.addEventListener('click', function(){
        ele.remove();
    });

    btn3.addEventListener('click', function(){
        let currentText = ele.firstChild.textContent;
        
        if(btn3.innerHTML === " Edit") {
            let input = document.createElement('input');
            input.type = 'text';
            input.value = currentText;
            input.style.width = '200px';
            input.style.padding = '5px';
            input.style.border = '2px solid #3498db';
            input.style.borderRadius = '5px';
            
            ele.innerHTML = '';
            ele.appendChild(input);
            ele.appendChild(btn1);
            ele.appendChild(btn2);
            ele.appendChild(btn3);
            
            btn3.innerHTML = " Save";
            input.focus();
            input.select();
        } else {
            let input = ele.querySelector('input');
            let newText = input.value.trim();
            if(newText === '') {
                alert('Task cannot be empty!');
                return;
            }
            
            ele.innerHTML = newText;
            ele.appendChild(btn1);
            ele.appendChild(btn2);
            ele.appendChild(btn3);
            btn3.innerHTML = " Edit";
        }
    });
});

// Enter key support
document.getElementById('info').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        document.getElementById('btn').click();
    }
});
