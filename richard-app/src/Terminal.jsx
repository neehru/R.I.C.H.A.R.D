import './App.css'

let termialList = [{id: 0, messageType: "welcome", 
    msg: "Welcome! Error and confirmation messages will show in this terminal"}];
let nextId = 1;

export function MessageToTerminal(messageType, msg){
    termialList.push({
        id: nextId++,
        messageType: messageType,
        msg: msg,
    });

    console.log("list:", JSON.stringify(termialList));

}

function Terminal(){
    return(
        <>
            <section id="terminal">
                <div id="terminal_header">
                    <p>R.I.C.H.A.R.D ~ bash</p>
                </div>
                <div id="terminal_body">
                    {termialList.map(tl => (
                        <p key={tl.id}>
                            <span class="heading"> {tl.messageType}@R.I.C.H.A.R.D</span>
                            <span class="whiteText">: ~$ </span>
                            <span class="message">{tl.msg}</span>
                        </p>
                    ))}
                </div>
            </section>
        </>
    )
}


export default Terminal