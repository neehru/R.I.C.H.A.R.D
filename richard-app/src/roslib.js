import * as ROSLIB from "roslib";

// ros2 launch rosbridge_server rosbridge_websocket_launch.xml

var ros = new ROSLIB.Ros({
    url: "ws://localhost:9090"
});

ros.on("connection", function() {
    console.log("Connected to websocket server");
    // subscribing to /cmd_vel topic once connected
    var teleop_publisher =  new ROSLIB.Topic({
        ros: ros,
        name: "/cmd_vel",
        messageType: "geometry_msgs/msg/Twist"
    });
    
    var twist = {
        linear: {
          x: 0.1,
          y: 0.2,
          z: 0.3,
        },
        angular: {
          x: -0.1,
          y: -0.2,
          z: -0.3,
        },
      };

      teleop_publisher.publish(twist);
});

ros.on('error', function(error) {
    console.log('Error connecting to websocket server: ', error);
});

ros.on('close', function() {
    console.log('Connection to websocket server closed.');
});

