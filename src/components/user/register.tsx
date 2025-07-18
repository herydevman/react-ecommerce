import { Box, TextField, Select, MenuItem, Button, FormControl, InputLabel } from "@mui/material";
import { useForm, Controller } from 'react-hook-form';
import { UserService } from "../../services/user-service";
import { UserInterface } from "../../interface/user-type";

type RegisterProps = {
    toLogin: (toggle: boolean)=>void
}

export function Register({toLogin}: RegisterProps) {
    const { control, register, handleSubmit, reset } = useForm()

    async function saveUser(data: any){
        await UserService.saveUser(data as UserInterface)
        reset()
    }

    return (
        <div className="flex flex-col m-auto items-center mt-4">
            <h1 className="text-3xl py-6">Register your account here</h1>
            <Box component="form" onSubmit={handleSubmit(saveUser)} className="flex w-full px-4 sm-px-0 md:w-2/3 flex-col gap-6">
                <Box className="flex gap-4 justify-center items-center !w-full">
                    <TextField
                        className="w-full"
                        {...register('name', {required: true})}
                        type="text"
                        label="name"
                    >
                        
                    </TextField>
                    <TextField
                        className="w-full"
                        {...register('lastname', {required: true})}
                        type="text"
                        label="lastname"
                    >
                        
                    </TextField>
                </Box>
                <Box  className="flex gap-4 justify-center items-center !w-full">
                    <TextField
                        className="w-full"
                        {...register('email', {required: true})}
                        type="email"
                        label="email"
                    >
                        
                    </TextField>
                    <TextField
                        className="w-full"
                        {...register('password', {required: true})}
                        type="password"
                        label="password"
                    >
                        
                    </TextField>
                </Box>
                <Box className="flex gap-4 justify-center items-center !w-full">
                    <FormControl className="flex gap-4 justify-center items-center !w-full">
                        <InputLabel>country</InputLabel>
                        <Controller
                            name="country"
                            control={control}
                            defaultValue=""
                            rules={{required: "Country must be set"}}
                            render={({field}) =>(
                                <Select label="country" className="w-full"
                                    {...field}>
                                    <MenuItem value="Madagascar">
                                        Madagascar
                                    </MenuItem>
                                    <MenuItem value="Etats-Unis">
                                        Etats-Unis
                                    </MenuItem>
                                    <MenuItem value="Belgique">
                                        Belgique
                                    </MenuItem>
                                </Select>
                            )}
                        >
                        
                        </Controller>
                    </FormControl>
                    <FormControl className="flex gap-4 justify-center items-center !w-full">
                        
                        <InputLabel>city</InputLabel>
                        <Controller
                            name="city"
                            control={control}
                            defaultValue=""
                            rules={{required: "City must be set"}}
                            render={({field})=>(
                                <Select label="city" className="w-full"
                                    {...field}
                                >

                                    <MenuItem value="Antananarivo">
                                        Antananarivo
                                    </MenuItem>
                                    <MenuItem value="New York">
                                        New York
                                    </MenuItem>
                                    <MenuItem value="Bruxelle">
                                        Bruxelle
                                    </MenuItem>
                                </Select>
                            )}
                        >
                        
                        </Controller>
                    </FormControl>
                </Box>
                <Box className="flex gap-4 justify-center items-center !w-full">
                    <TextField
                        className="w-full"
                        {...register('address', {required: true})}
                        label="address"
                        type="text"
                    >

                    </TextField>
                    <TextField
                        className="w-full"
                        {...register('phone', {required: true})}
                        label="phone"
                        type="number"
                    >

                    </TextField>
                </Box>

                <FormControl>
                    <InputLabel>Payements</InputLabel>
                    <Controller
                        name="payement"
                        control={control}
                        defaultValue={[]}
                        rules={{required: "Payement is required"}}
                        render={({field})=>(

                            <Select
                                label
                                {...field}
                                
                                multiple
                            >
                                <MenuItem value="paypal">Paypal</MenuItem>
                                <MenuItem value="payeer">Payeer</MenuItem>
                                <MenuItem value="payoneer">Payoneer</MenuItem>
                            </Select>
                        )}
                    >

                    </Controller>
                </FormControl>
                <Box className="m-auto flex gap-6 items-center">
                    <Button className="!text-white !p-3 !bg-purple-800" type="submit">register</Button>
                    or
                    <Button className="!lowercase !p-3 !text-green-800" onClick={()=>toLogin(false)}>login</Button>
                </Box>
            </Box>
        </div>
    )
}
