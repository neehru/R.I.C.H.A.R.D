import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

function TeleopToggleButton( {MessageToTerminal} ) {
  const [alignment, setAlignment] = React.useState('keyboard');

  // TODO: check that controller connected to laptop
  const handleChange = (event, newAlignment) => {
    if (newAlignment != null){
      MessageToTerminal("control", "Control the rover using the "+ newAlignment);
      setAlignment(newAlignment); 
    }
  };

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
    </section>
  );
}

export default TeleopToggleButton
