import * as React from 'react';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import KeyboardIcon from '@mui/icons-material/Keyboard';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';

function TeleopToggleButton() {
  const [alignment, setAlignment] = React.useState('web');

  const handleChange = (event, newAlignment) => {
    setAlignment(newAlignment);
  };

  return (
    <ToggleButtonGroup
      color="white"
      value={alignment}
      exclusive
      onChange={console.log("clicked")}
      aria-label="Platform"
    >
      <ToggleButton value="Keyboard"><KeyboardIcon /></ToggleButton>
      <ToggleButton value="Controller"><SportsEsportsIcon /></ToggleButton>
    </ToggleButtonGroup>
  );
}

export default TeleopToggleButton
