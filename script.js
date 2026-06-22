function fetchdata(event) {
    event.preventDefault();

    const count = Number(document.getElementById("count").value);
    const width = Number(document.getElementById("width").value);
    const height = Number(document.getElementById("height").value);
    const bgcolor = document.getElementById("bgcolor").value.trim();
    const radius = Number(document.getElementById("radius").value);
    const text = document.getElementById("text").value.trim();
    const txtcolor = document.getElementById("txtcolor").value.trim();
    const gap = Number(document.getElementById("gap").value);

    const output = document.getElementById("output");
    output.innerHTML = "";

    // Validation
    if (
        !count || count <= 0 ||
        !width || width <= 0 ||
        !height || height <= 0 ||
        radius < 0 ||
        !text ||
        gap < 0
    ) {
        alert("Please enter valid positive values in all required fields.");
        return;
    }

   
    const hexColorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;

    if (!hexColorRegex.test(bgcolor)) {
        alert("Background color must be a valid HEX color (e.g. #ff0000 or #f00).");
        return;
    }

    if (!hexColorRegex.test(txtcolor)) {
        alert("Text color must be a valid HEX color (e.g. #ffffff or #fff).");
        return;
    }

   
    for (let i = 0; i < count; i++) {
        const x = document.createElement("div");

        x.style.width = width + "px";
        x.style.height = height + "px";
        x.style.backgroundColor = bgcolor;
        x.style.borderRadius = radius + "px";
        x.style.marginBottom = gap + "px";
        x.style.color = txtcolor;
        x.style.display = "flex";
        x.style.justifyContent = "center";
        x.style.alignItems = "center";
        x.innerText = text;

        output.appendChild(x);
    }
}