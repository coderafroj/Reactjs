import Input from './Input'
import bg from '../bg.jpg'
import useCurrency from '../useCurrency'
import { useEffect, useState } from 'react'
function Currency(){
    const [amount,setAmount]=useState("")
    let [convertedAmount,setConvertedAmount]=useState("")
    const [to,setTo]=useState('inr')
    const [from,setFrom]=useState('usd')
    let currencyInfo=useCurrency(from)
    let options=Object.keys(currencyInfo)
    const swap=()=>{
        setTo(from)
        setFrom(to)
        setAmount(convertedAmount)
        // setConvertedAmount(amount)
    }
    let rate=currencyInfo[to]
    console.log(currencyInfo);
    

    
    // const convert=()=>{
    //     setConvertedAmount(amount*currencyInfo[to])
    // }
    convertedAmount=amount!=="" && rate ?amount*rate.toFixed():"fuck"
    // useEffect(()=>{
    //     convert()
    // },[amount])
    


    return(
        <div style={{backgroundImage:`url('${bg}')`}} className='w-full h-screen bg-center bg-cover flex justify-center items-center flex-wrap'>
            <div className='w-full'>
                <div className='w-full max-w-md mx-auto bg-white/30 px-4 py-5 rounded-2xl border backdrop-blur-xs border-gray-60'>
                    <form onSubmit={(e)=>{
                        e.preventDefault()
                        convert()

                    }}>
                        <div>
                            <Input
                                amount={amount}
                                amountChange={(c)=>setAmount(c)}
                                label='from'
                                currencyChange={(c)=>setFrom(c)}
                                selectCurrency={from}
                                currencyOptions={options}


                            />

                        </div>
                        <div className='relative w-full h-0.5'>
                            <button className='absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white bg-blue-500 px-1.5 rounded-lg py-2' type='button' onClick={swap}>swap</button>
                        </div>
                        <div>
                            <Input
                            amount={convertedAmount}
                            label='to'
                            // amountChange={(a)=>setConvertedAmount(a)}
                            currencyChange={(c)=>setTo(c)}
                            amountDisable={true}
                            currencyOptions={options}
                            selectCurrency={to}
                            />
                        </div>
                        <button className='w-full bg-blue-400 rounded-lg mt-3 py-1 text-white uppercase '>convert {from.toUpperCase()} To {to.toLowerCase()}</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
export default Currency