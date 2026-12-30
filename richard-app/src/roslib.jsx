import * as ROSLIB from "roslib";

// ros2 launch rosbridge_server rosbridge_websocket_launch.xml

let x_linear = 10; let y_linear = 0; let z_linear = 0;
let x_angular = 10; let y_angular = 0; let z_angular = 0;

var ros = new ROSLIB.Ros({
    url: "ws://localhost:9090"
});

// subscribing to /cmd_vel topic once connected
var teleop_publisher =  new ROSLIB.Topic({
    ros: ros,
    name: "/cmd_vel",
    messageType: "geometry_msgs/msg/Twist"
});

export function CmdVelPublish(){
    var twist = {
        linear: {
        x: x_linear,
        y: y_linear,
        z: z_linear,
        },
        angular: {
        x: x_angular,
        y: y_angular,
        z: z_angular,
        },
    };
        console.log("in cmd vel");
    teleop_publisher.publish(twist);
}

function Roslib(){

    ros.on("connection", function() {
        console.log("Connected to websocket server");
    });

    ros.on('error', function(error) {
        console.log('Error connecting to websocket server: ', error);
    });

    ros.on('close', function() {
        console.log('Connection to websocket server closed.');
    });

}

export default Roslib


