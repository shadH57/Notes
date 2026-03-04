import TextField from "@mui/material/TextField";
import { useState } from "react";

export const TitleButton = ({value, onChange}) => {

    return (
      <TextField
        label="Title"
        variant="standard"
        type="text"
        value={value}
        onChange={onChange}
        sx={{
          '& .MuiInputLabel-root': {
            color: "white",
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: "#7480ff"
          },
          '& .MuiInput-root': {
            '&:before': {
              borderBottomColor: 'gray', 
            },
            '&:hover:not(.Mui-disabled):before': {
              borderBottomColor: 'white', 
            },
            '&:after': {
              borderBottomColor: "#7480ff", 
            },
            'color' : 'white'
          },
          
        }} 
      />
    )
}

export const TextArea = ({value,onChange}) => {
  
  return (
    <TextField
      id="outlined-multiline-static"
      label="Content"
      value={value}
      onChange={onChange}
      multiline
      rows={6}
      sx={{
        // Input text color
        color: "white",

        // Label styles
        '& .MuiInputLabel-root': {
          color: "white",
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: "#7480ff"
        },

        // Border/Fieldset styles (for outlined variant)
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: 'gray',
          },
          '&:hover fieldset': {
            borderColor: 'white',
          },
          '&.Mui-focused fieldset': {
            borderColor: "#7480ff",
          },
          'color': 'white'
        },
      }}
    />
  )
}

export const FixedTitleField = ({value, onChange}) => {

    return (
      <TextField
        label="Title"
        InputLabelProps={{shrink : true}}
        variant="standard"
        type="text"
        value={value}
        onChange={onChange}
        sx={{
          '& .MuiInputLabel-root': {
            color: "white",
          },
          '& .MuiInputLabel-root.Mui-focused': {
            color: "#7480ff"
          },
          '& .MuiInput-root': {
            '&:before': {
              borderBottomColor: 'gray', 
            },
            '&:hover:not(.Mui-disabled):before': {
              borderBottomColor: 'white', 
            },
            '&:after': {
              borderBottomColor: "#7480ff", 
            },
            'color' : 'white'
          },
          
        }} 
      />
    )
}

export const FixedTextArea = ({value,onChange}) => {
  
  return (
    <TextField
      id="outlined-multiline-static"
      InputLabelProps={{shrink : true}}
      label="Content"
      value={value}
      onChange={onChange}
      multiline
      rows={6}
      sx={{
        // Input text color
        color: "white",

        // Label styles
        '& .MuiInputLabel-root': {
          color: "white",
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: "#7480ff"
        },

        // Border/Fieldset styles (for outlined variant)
        '& .MuiOutlinedInput-root': {
          '& fieldset': {
            borderColor: 'gray',
          },
          '&:hover fieldset': {
            borderColor: 'white',
          },
          '&.Mui-focused fieldset': {
            borderColor: "#7480ff",
          },
          'color': 'white'
        },
      }}
    />
  )
}
