import { Box, Button, TextField } from "@mui/material";
import React, { useState } from "react";

type formType = {
  name: string,
  lastname: string,
  email: string,
  password: string
}

export function Contact() {

  const [ form, setForm ] = useState<formType>(
    {
      name: "",
      lastname: "",
      email: "",
      password: ""
    }
  )

  function handleChange(e: React.ChangeEvent<HTMLInputElement>){
    setForm({... form!, [e.target.name]: e.target.value})
  }

  function handleSubmit(e: React.FormEvent){
    e.preventDefault()
    console.log("form submitted", form)
  }

  return <div className="text-center py-6">
  <h1 className="text-4xl">Contact us</h1>
    <Box 
      component="form" 
      onSubmit={handleSubmit}
      className="flex flex-col w-full sm:px-0 px-10 sm:w-1/2 gap-2 m-auto py-10"
      >

      <TextField 
        label="name"
        name="name"
        value={form!.name}
        onChange={handleChange}
        required
      >
      </TextField>
      <TextField
        label="lastname"
        name="lastname"
        value={form!.lastname}
        onChange={handleChange}
        required
      >
      </TextField>

      <TextField
        label="email"
        name="email"
        value={form!.email}
        onChange={handleChange}
        required
      >
      </TextField>

      <TextField
        label="password"
        name="password"
        value={form!.password}
        onChange={handleChange}
        required
      ></TextField>
      <Button type="submit" className="w-1/2 !m-auto">Submit</Button>
    </Box>
  </div>
}
