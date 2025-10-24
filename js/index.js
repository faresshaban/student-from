import {b as f} from "./bootstrap.esm-6c2c52b9.js";
window.bootstrap = f;
let a = document.querySelectorAll("form .input")
  , d = []
  , l = document.querySelector("form")
  , s = document.querySelector("form button")
  , m = document.querySelector("#Data table tbody")
  , c = document.querySelector("#Data p.alert")
  , r = 0
  , b = document.querySelector("#Search input")
  , u = document.querySelector(".box i.back");
window.checkRegex = function(t) {
    let e = t.getAttribute("name"), i = t.value, n = t.parentElement.nextElementSibling, o;
    e == "firstName" || e == "lastName" ? o = /^[A-Za-z]{3,}$/ : e == "email" ? o = /^[A-Za-z]+[0-9_\-\.]*@(gmail|yahoo|outlook)\.(com|org|io)$/ : e == "age" ? o = /^[1-9]{1}[0-9]?$/ : e == "phone" && (o = /^(02)?01(0|1|2|5)[0-9]{8}$/),
    o.test(i) ? (t.classList.add("is-valid"),
    t.classList.remove("is-invalid"),
    n.classList.add("d-none"),
    t.setAttribute("valid", "true")) : (i == "" ? n.textContent = "This field is required" : n.textContent = "Invalid Field",
    t.classList.add("is-invalid"),
    t.classList.remove("is-valid"),
    n.classList.remove("d-none"),
    t.setAttribute("valid", "false"))
}
;
l.addEventListener("submit", function(t) {
    var n;
    if (t.preventDefault(),
    (n = document.querySelector("form input:focus")) == null || n.blur(),
    !isFormValid())
        return 0;
    let e = resetInputs()
      , i = l.getAttribute("data-form");
    i == "add" ? submitAdd(e) : i == "edit" && submitEdit(e),
    resetInputs()
});
b.addEventListener("keyup", function() {
    filterStudents(this.value)
});
window.submitAdd = function(t) {
    t.id = ++r,
    d.push(t),
    showStudent(t),
    updateData()
}
;
window.submitEdit = function(t) {
    t.id = parseInt(l.getAttribute("data-student-id"));
    let e = d.findIndex(i => i.id == t.id);
    d[e] = t,
    updateData(),
    displayData(d),
    toggleForm(),
    u.classList.add("d-none")
}
;
window.showStudent = function(t) {
    isDataEmpty(),
    m.innerHTML += `  <tr data-student-id="${t.id}">
                    <td>${t.id}</td>
                    <td>${t.firstName}</td>
                    <td>${t.lastName}</td>
                    <td>${t.email}</td>
                    <td>${t.age}</td>
                    <td>${t.phone}</td>
                    <td>
                    <button class="btn btn-info text-light me-2" onclick="editStudent('${t.id}')">Edit</button>
                    <button class="btn btn-danger" onclick="deleteStudent('${t.id}')">Delete</button>
                    </td>
                    </tr>`
}
;
window.updateData = function() {
    localStorage.setItem("students", JSON.stringify(d)),
    localStorage.setItem("id", r)
}
;
window.displayData = function(t) {
    isDataEmpty(),
    m.innerHTML = "";
    for (let e of t)
        showStudent(e)
}
;
window.deleteStudent = function(t) {
    let e = d.findIndex(n => n.id == t);
    d.splice(e, 1),
    document.querySelector(`table tbody tr[data-student-id="${t}"]`).remove(),
    updateData(),
    isDataEmpty()
}
;
window.editStudent = function(t) {
    resetForm();
    let e = d.findIndex(n => n.id == t)
      , i = {
        ...d[e]
    };
    delete i.id;
    for (let n in i) {
        console.log(n);
        let o = document.querySelector(`form input[name="${n}"]`);
        console.log(o),
        o.value = i[n],
        o.setAttribute("valid", "true")
    }
    l.setAttribute("data-student-id", t),
    toggleForm(),
    document.querySelectorAll("table button").forEach(n => {
        n.disabled = !0
    }
    ),
    u.classList.remove("d-none")
}
;
window.toggleForm = function() {
    let t = l.getAttribute("data-form");
    t == "add" ? (s.textContent = "Edit",
    s.classList.remove("btn-success"),
    s.classList.add("btn-info"),
    l.setAttribute("data-form", "edit")) : t == "edit" && (s.textContent = "Add",
    s.classList.add("btn-success"),
    s.classList.remove("btn-info"),
    l.setAttribute("data-form", "add"))
}
;
window.resetForm = function() {
    l.reset(),
    console.log(a);
    for (let t of a)
        t.classList.remove("is-valid", "is-invalid"),
        console.log(t.parentElement.nextElementSibling),
        t.parentElement.nextElementSibling.classList.add("d-none")
}
;
window.isDataEmpty = function() {
    d.length == 0 ? c.classList.remove("d-none") : c.classList.add("d-none")
}
;
window.isFormValid = function() {
    for (let t of a)
        if (t.getAttribute("valid") == "false")
            return !1;
    return !0
}
;
window.resetInputs = function() {
    let t = {};
    for (let e of a) {
        let i = e.getAttribute("name")
          , n = e.value;
        t[i] = n,
        e.classList.remove("is-valid")
    }
    return l.reset(),
    t
}
;
window.filterStudents = function(t) {
    let e = [];
    for (let i of d)
        (i.firstName.includes(t) || i.lastName.includes(t) || i.email.includes(t) || i.age.toString().includes(t) || i.phone.includes(t)) && e.push(i);
    displayData(e)
}
;
window.forgetEdit = function() {
    resetForm(),
    toggleForm(),
    document.querySelectorAll("table button").forEach(t => {
        t.disabled = !1
    }
    ),
    u.classList.add("d-none")
}
;
(function() {
    localStorage.getItem("students") == null ? updateData() : (d = JSON.parse(localStorage.getItem("students")),
    r = parseInt(localStorage.getItem("id")),
    displayData(d))
}
)();
