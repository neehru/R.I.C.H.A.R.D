import { useEffect } from "react";

// https://stackoverflow.com/questions/61740073/how-to-detect-keydown-anywhere-on-page-in-a-react-app

let currentKey = '';

function GameController() {
    useEffect(() => {
        function handleKeyDown(e) {
            console.log(e.key);
            currentKey = e.key
        }

        document.addEventListener('keydown', handleKeyDown);

        // Don't forget to clean up
        return function cleanup() {
        document.removeEventListener('keydown', handleKeyDown);
        }
    }, []);

//   return <div>Keydown: {currentKey}</div>;
}
export default GameController;