import * as ROSLIB from "roslib";

var ros = new ROSLIB.Ros({
    url: "ws://localhost:9090"
});

ros.on("connection", function() {
    console.log("Connected to websocket server");
    // subscribing to camera topic once connected
    // DON'T NEED FOR CAMERA, but will need for imu and publishing to teleop etc
    // var camera_listener =  new ROSLIB.Topic({
    //     ros: ros,
    //     name: "/camera/image_raw",
    //     messageType: "sensor_msgs/msg/Image"
    // });
    // camera_listener.subscribe(function(message){
    //     console.log("Recieved msg on " + camera_listener.name + ": " + message.data);
    //     // camera_listener.unsubscribe();
    // });
});

ros.on('error', function(error) {
    console.log('Error connecting to websocket server: ', error);
});

ros.on('close', function() {
    console.log('Connection to websocket server closed.');
});

