const completeTask = (evento) => {
    const element = evento.target;
    const text = element.nextElementSibling;

    element.classList.toggle("fas");
    element.classList.toggle("far");
    element.classList.toggle("completeIcon");

    if (text) {
        if (element.classList.contains("completeIcon")) {
            text.style.textDecoration = "line-through";
            text.style.opacity = "0.7";

          
            element.style.color = "#2ECC71"; 
        } else {
            text.style.textDecoration = "none";
            text.style.opacity = "1";

            
            element.style.color = "#6C63FF"; 
        }
    }
};

const checkComplete = () => {
    const i = document.createElement("i");
    i.classList.add("far", "fa-check-square", "icon");
    i.style.cursor = "pointer";
    i.style.color = "#6C63FF"; 
    i.addEventListener("click", completeTask);

    return i;
};

export default checkComplete;