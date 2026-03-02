function Example(){
    function add(){
        const a= document.getElementById("num1").value;
        const b= document.getElementById("num2").value;
        const sum=Number(a)+Number(b);
        document.getElementById("result").innerText=sum;
        console.log(sum)
    }
    return (  <div>
        <h1>Hello example for using jsx expressions</h1>
        <input type="number" id="num1"/>
        <input type="number" id="num2"/>
        <button onClick="add()">Add</button>
    </div>)
}