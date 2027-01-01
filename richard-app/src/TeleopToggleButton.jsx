import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import { useState } from 'react';
import SpeedTurnVisualisation from './SpeedTurnVisualisation';

let showSpeedTurn = () => {};

export function UpdateGuiSpeedTurn (speedTurn){
  console.log ("in guiudae: " + speedTurn.linear + " " + speedTurn.angular);
  showSpeedTurn(speedTurn);
}

function TeleopToggleButton( {MessageToTerminal} ) {
  const [alignment, setAlignment] = React.useState('keyboard');
  const [speedTurn, setSpeedTurn] = useState({linear: 0, angular: 0});
  showSpeedTurn = setSpeedTurn

  // TODO: check that controller connected to laptop
  const handleChange = (event, newAlignment) => {
    if (newAlignment != null){
      MessageToTerminal("control", "Control the rover using the "+ newAlignment);
      setAlignment(newAlignment); 
    }
  };

  React.useEffect(() => {MessageToTerminal("control", 
    "Control the rover using the keyboard. Connect an xbox controller and click toggle above to change the control method");},[]);

  return (
    <section id="toggleButton">
      <ToggleButtonGroup
        color="primary"
        value={alignment}
        exclusive
        onChange={handleChange}
        aria-label="Platform"
      >
        <ToggleButton value="keyboard"><KeyboardIcon /></ToggleButton>
        <ToggleButton value="controller"><SportsEsportsIcon /></ToggleButton>
      </ToggleButtonGroup>
      <SpeedTurnVisualisation speedTurn = {speedTurn}/>
      {/* <p>{speedTurn.linear} {speedTurn.angular}</p> */}
    </section>
  );
}

export default TeleopToggleButton
