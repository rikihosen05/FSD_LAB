const form=document.getElementById('admissionform');
const message=document.getElementById('message');
const output=document.getElementById('output');

form.addEventListener('submit',function(e){
    e.preventDefault();
    const name=form.name.value;
    const email=form.email.value;
    const phone=form.phone.value;
    const age=form.age.value;
    const course=form.course.value;
    if(!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !/^\d{10}$/.test(phone) || age<16 || age>100 || !course){
        message.textContent="Please enter valid details!";
        return;
    }
    message.textContent="Form submitted successfully!";
    output.innerHTML=`Name: ${name}<br>Email: ${email}<br>Phone: ${phone}<br>Age: ${age}<br>Course: ${course}`;
    form.reset();
});
