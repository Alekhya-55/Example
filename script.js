async function getData() {

    var api = "https://jsonplaceholder.typicode.com/users";

    try {

        let res = await fetch(api);
        let data = await res.json();

        let table = "<table border='1'>";

        table += "<tr>";
        table += "<th>ID</th>";
        table += "<th>Name</th>";
        table += "<th>Email</th>";
        table += "</tr>";

        for (let i = 0; i < data.length; i++) {

            table += "<tr>";
            table += "<td>" + data[i].id + "</td>";
            table += "<td>" + data[i].name + "</td>";
            table += "<td>" + data[i].email + "</td>";
            table += "</tr>";
        }

        table += "</table>";

        document.getElementById("result").innerHTML = table;

    } 
    catch (error) {
        console.log(error);
    }
}