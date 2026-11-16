function Input({
    label,
    amount,
    amountChange,
    currencyChange,
    selectCurrency,
    currencyOptions=[],
    currencyDisable=false,
    amountDisable=false
}){
    return(
        <div className="bg-white p-3 rounded-lg text-sm flex">
            <div className="w-1/2 flex justify-start flex-wrap">
                <label htmlFor="" className="inline-block text-black/40 mb-2">{label}</label>
                <input type="text" className="w-full bg-transparent outline-none border-none"
                value={amount}
                onChange={(e)=>amountChange && amountChange(Number(e.target.value))}
                disabled={amountDisable}
                />

            </div>
            <div className="w-1/2 flex-wrap flex justify-end text-right">
                <p className="text-black/40 mb-2 w-full">currency</p>
                <select name="" id="" className="bg-gray-100 rounded-lg px-1 py-1 outline-none " onChange={(e)=>currencyChange && currencyChange(e.target.value)} value={selectCurrency}>
                    {currencyOptions.map((c)=>(
                        <option value={c} key={c}>{c}</option>
                    ))}
                </select>
            </div>
        </div>
    )
}
export default Input