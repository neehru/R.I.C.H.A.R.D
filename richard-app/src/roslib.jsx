import * as ROSLIB from "roslib";
import { UpdateGuiSpeedTurn } from "./TeleopToggleButton";
// ros2 launch rosbridge_server rosbridge_websocket_launch.xml

// these vals with get overwritten after subscribing to topic
let x_linear = 0; let y_linear = 0; let z_linear = 0;
let x_angular = 0; let y_angular = 0; let z_angular = 0;
let speedTurn = {linear: 0, angular: 0};

var ros = new ROSLIB.Ros({
    url: "ws://localhost:9090"
});

// publishing + subscribing to /cmd_vel topic once connected
var teleop_publisher =  new ROSLIB.Topic({
    ros: ros,
    name: "/cmd_vel",
    messageType: "geometry_msgs/msg/Twist"
});

teleop_publisher.subscribe(function (message) {
    speedTurn = {linear: message.linear.x, angular: message.angular.z};
    UpdateGuiSpeedTurn(speedTurn);
    console.log(
        "Roslib message on " + teleop_publisher.name + ", linear_x: " + message.linear.x + " angular_z: " + message.angular.z
    );
});


// TODO: add limits
// TODO: fix turning issue it continues turning in same direction
function updateSpeed(key){

    switch (key){
        case "w":
            if (x_linear == 0){
                x_linear = 0.5;
            } else {
                x_linear = x_linear*1.1
            }
        break;
        case "a":
            if (z_angular == 0){
                z_angular = 1;
            } else {
                z_angular = z_angular*1.1
            }
        break;
        case "s":
            x_linear = 0;
            z_linear = 0;
            x_angular = 0;
            z_angular = 0;
        break;
        case "d":
            if (z_angular == 0){
                z_angular = -1;
            } else {
                z_angular = z_angular*1.1
            }
        break;
    }
}

export function CmdVelPublish(key){

    updateSpeed(key);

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


