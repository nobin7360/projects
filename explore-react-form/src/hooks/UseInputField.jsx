import { useState } from "react"

const useInputField=(defaultValue)=>{
    const [fieldValue,setFieldValue]=useState(defaultValue)

    const handleFieldOnChnage=e=>{
        setFieldValue(e.target.value)
    }
    return [fieldValue,handleFieldOnChnage]
}
export default useInputField;