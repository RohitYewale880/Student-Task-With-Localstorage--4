let cl = console.log;

let tablebody = document.getElementById('tablebody');
let stdform = document.getElementById('stdform');
let fname = document.getElementById('fname');
let lname = document.getElementById('lname');
let email = document.getElementById('email');
let contact = document.getElementById('contact');
let btnAddstudent = document.getElementById('btnAddstudent');
let btnUpdatestudent = document.getElementById('btnUpdatestudent');

let stdarr;
if (localStorage.getItem('stdarr')) {
    stdarr = JSON.parse(localStorage.getItem('stdarr'))
} else {
    stdarr = [];
}

function addarrtolocalstorage() {
    localStorage.setItem('stdarr', JSON.stringify(stdarr));
}

function sweetalert(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}

//create and read
function CreateTable(arr) {
    let result = '';

    arr.forEach((ele, i) => {
        result += `
                                    <tr id ="${ele.stdId}">
                                        <td>${i + 1}</td>
                                        <td>${ele.fname} ${ele.lname}</td>
                                        <td>${ele.email}</td>
                                        <td>${ele.contact}</td>
                                        <td><i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                        <td><i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i></td>
                                    </tr>
        `
    })

    tablebody.innerHTML = result;
}

function onAddstudent(eve) {
    eve.preventDefault();
    let stdobj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdId: Date.now().toString()
    }
    stdform.reset();
    stdarr.push(stdobj);
    addarrtolocalstorage();

    let tr = document.createElement('tr');
    tr.id = stdobj.stdId;
    tr.innerHTML = `
                                        <td>${stdarr.length}</td>
                                        <td>${stdobj.fname} ${stdobj.lname}</td>
                                        <td>${stdobj.email}</td>
                                        <td>${stdobj.contact}</td>
                                        <td><i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                        <td><i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i></td>
    `
    tablebody.append(tr);

    sweetalert(`The student ${stdobj.fname} ${stdobj.lname} is Added successfully...!`, 'success')
}

///remove
function onRemove(eve) {
    let REMOVE_ID = eve.closest('tr').id;
    let getconfirm = confirm('Are you sure do you want to delete this student..!');

    if (getconfirm) {
        let getindex = stdarr.findIndex((ele) => ele.stdId === REMOVE_ID);
        let item = stdarr.splice(getindex, 1);
        addarrtolocalstorage();

        eve.closest('tr').remove();

        let tds = [...document.querySelectorAll('#tablebody tr td:first-child')]
        tds.forEach((ele, i) => ele.innerText = (i + 1))

        sweetalert(`The student ${item[0].fname} ${item[0].lname} is Remove successfully...!`, 'error')
    }
}

//edit and update
function onEdit(eve) {
    let EDIT_ID = eve.closest('tr').id;
    localStorage.setItem('EDIT_ID', JSON.stringify(EDIT_ID))
    let EDIT_OBJ = stdarr.find((ele) => ele.stdId === EDIT_ID);

    fname.value = EDIT_OBJ.fname;
    lname.value = EDIT_OBJ.lname;
    email.value = EDIT_OBJ.email;
    contact.value = EDIT_OBJ.contact;

    btnAddstudent.classList.add('d-none');
    btnUpdatestudent.classList.remove('d-none');
}

function onUpdatestudent(eve) {
    let Updated_Id = JSON.parse(localStorage.getItem('EDIT_ID'));
    localStorage.removeItem('EDIT_ID');

    let UPDATED_OBJ = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdId: Updated_Id
    }

    stdform.reset();

    let getindex = stdarr.findIndex((ele) => ele.stdId === Updated_Id);
    stdarr[getindex] = UPDATED_OBJ;
    addarrtolocalstorage();

    let tr = [...document.getElementById(Updated_Id).children]
    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`;
    tr[2].innerText = UPDATED_OBJ.email;
    tr[3].innerText = UPDATED_OBJ.contact;

    btnAddstudent.classList.remove('d-none');
    btnUpdatestudent.classList.add('d-none');

    sweetalert(`The student ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is Upated successfully...!`, 'success')
}

CreateTable(stdarr);
stdform.addEventListener('submit', onAddstudent)
btnUpdatestudent.addEventListener('click', onUpdatestudent)