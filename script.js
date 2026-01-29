 const form = document.getElementById("contactForm");

  form.addEventListener("submit",(e)=> {
    e.preventDefault();
    console.log("Form submitted without reload");
    form.reset();
  });
  
