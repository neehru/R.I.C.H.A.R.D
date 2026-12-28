import './App.css'
import { MessageToTerminal } from './Terminal'

// ros2 run web_video_server web_video_server

function Camera(){
    return(
        <>
            <section id="camera">
                <img src="http://localhost:8080/stream?topic=/camera/image_raw"
                    alt="camera feed"
                    onLoad={() => MessageToTerminal("status", "Camera feed connected")}
                    onError={() => MessageToTerminal("error", "Camera feed failed to load. Is web_video_server running?")}
                />
            </section>
        </>
    )
}


export default Camera