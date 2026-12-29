import './App.css'

// ros2 run web_video_server web_video_server

function Camera( {MessageToTerminal }){
    return(
        <>
            <section id="camera">
                <img src="http://localhost:8080/stream?topic=/camera/image_raw"
                    alt="camera feed"
                    onLoad={() => MessageToTerminal("camera", "Camera feed connected")}
                    onError={() => MessageToTerminal("error", "Camera feed failed to load. Is web_video_server running?")}
                />
                <section id="camera_buttons">
                    <button>Save photo</button>
                    <button>Save panorama</button>
                    <button>leftarrow</button>
                    <button>rightarrow</button>
                </section>
            </section>
        </>
    )
}


export default Camera