import { useEffect } from "react";
import { CmdVelPublish } from "./roslib";

// https://stackoverflow.com/questions/61740073/how-to-detect-keydown-anywhere-on-page-in-a-react-app

// let currentKey = '';
let moveKeys = ['w', 'W', 'a', 'A', 's', 'S', 'd', 'D']

function KeyPressed() {
    useEffect(() => {
        function handleKeyDown(e) {
            if (moveKeys.includes(e.key)){
                console.log(e.key);
                // publish to cmd_vel pass e.key as param
                CmdVelPublish(e.key.toLowerCase());
            }
        }

        document.addEventListener('keydown', handleKeyDown);

        // Don't forget to clean up
        return function cleanup() {
        document.removeEventListener('keydown', handleKeyDown);
        }
    }, []);

//   return <div>Keydown: {currentKey}</div>;
}
export default KeyPressed;