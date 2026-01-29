import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react'

export default function Formfiled({
    elementtype='input', inputtype, labeltext, id,
     placeholder, name, value, onchange, onBlur, classname,
      starticon, error, touched, option , isExistError ,defaultOption
}) {
    function renderelement() {
        switch (elementtype) {
            case "input":
                return (
                    <>
                        <input type={inputtype}
                            id={id}
                            name={name}
                            placeholder={placeholder}
                            value={value}
                            onChange={onchange}
                            onBlur={onBlur}
                            className={`form-controls ${classname}`} />
                    </>
                );
            case "select":
                return (
                    <>
                        <select className={`form-controls ${classname}`}
                            name={name}
                            id={id}
                            value={value}
                            onChange={onchange}
                            onBlur={onBlur}
                            defaultChecked={defaultOption}
                        >
                            {
                            option.map((option,index)=>(
                                 <option key={index} value={option.value}>{option.text}</option>
                            ))
                        }
                        </select>
                        
                    </>

                );
                case "textarea":
                    return (
                    <>
                        <textareat 
                            id={id}
                            name={name}
                            placeholder={placeholder}
                            value={value}
                            onChange={onchange}
                            onBlur={onBlur}
                            className={`form-controls min-h-24 ${classname}`} ></textareat>
                    </>
                );

        }

    }
    return <>
        <div className='name mb-3 '>
            <label htmlFor={id} className='text-sm mb-1.5'>{labeltext}</label>
            <div className='relative'>
                {renderelement()}
                <FontAwesomeIcon icon={starticon} className='absolute text-gray-400 left-4 top-1/2 -translate-y-1/2' />
            </div>
            {error && touched ? <p className='text-red-400'>*{error}</p> : ""}
            {isExistError &&  <p className='text-red-400'>*{isExistError}</p> }
        </div>
    </>
}
