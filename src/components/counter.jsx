import useCounterStore from '../store/store.js'

const Counter = () =>{
    const { count, increment, decrement , showName , name} = useCounterStore()
    return (
        <>
            <div>
                <button onClick={()=>increment()}>+</button>
                <p>{count}</p>
                <button onClick={()=>decrement()}>-</button>
                <p>{name}</p>
                <button onClick={()=>showName()}>names</button>
            </div>
        </>
    )
}
export default Counter;