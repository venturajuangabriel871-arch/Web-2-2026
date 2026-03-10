const deleteTask = (evento) => {
    const parent = evento.target.parentElement;
    parent.remove();
};

const deleteIcon = () => {
    const i = document.createElement("i");

    i.classList.add("fas", "fa-trash-alt", "trashIcon", "icon");

    i.style.cursor = "pointer";
    i.style.transition = "0.3s"; 

    
    i.addEventListener("mouseover", () => {
        i.style.color = "#b91c1c"; 
        i.style.transform = "scale(1.2)";
    });

    
    i.addEventListener("mouseout", () => {
        i.style.color = "#ef4444";
        i.style.transform = "scale(1)";
    });

    i.addEventListener("click", deleteTask);

    return i;
};

export default deleteIcon;