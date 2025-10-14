import React, { useEffect, useState } from 'react'

function Quotes() {

    const [fetchedQuote,setFetchedQuote] = useState({
        id:"aaa",
        content:"bbb",
    })
    const [isloading,setIsLoading] = useState(true)
    const [favorites,setFavorites] = useState([])
    const [showFavorite,setShowFavorite] = useState(false)
    const url = "http://api.quotable.io"
    useEffect(()=>{
        async function ApiCall(){
            try {
                setIsLoading(true)
                const response = await fetch(`${url}/random`,{
                    method:"GET",
                });
                
                if (response.ok){
                    setIsLoading(false)
                    let json = await response.json()
                    const request = {id:json._id,content:json.content,author:json.author,favorite:false}
                
                    setFetchedQuote(request)
                }
                
               
            } catch (error) {
                console.log(error)
                setIsLoading(false)
            }
        }
     ApiCall()
        
    },[])
    async function fetcheQuote(){
        try {
            setIsLoading(true)
            const response = await fetch(`${url}/random`,{
                method:"GET",
            })
            
            if (response.ok){
                let json = await response.json()
                setFetchedQuote(prev => ({id:json._id,content:json.content,author:json.author,favorite:false}))
                setIsLoading(false)
            }
        } catch (error) {
            console.log(Error)
            setIsLoading(false)
        }
    }

    function handleFavorite(){
        const quote = {...fetchedQuote,favorite:true}
        setFetchedQuote(quote)
        setFavorites(prev => [...prev,quote])
        
    }
    function handleDisplayFavorites(){
        
        setShowFavorite(!showFavorite)
    }
    function handleDeleteFavorite(id){
        console.log(id)
        
        setFavorites(prev => prev.filter(element =>( element.id !== id)))
    }
    
  return (
  
                        <div className="flex justify-center items-center min-h-screen">
                            <button onClick={handleDisplayFavorites} className="btn btn-square">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-[1.2em]"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                            </button>
                            <div className="flex justify-center items-center min-h-screen"></div>
                            {showFavorite ? (
                <div className="w-full max-w-4xl mx-auto">
                    <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Your Favorite Quotes</h1>
                    <button onClick={handleDisplayFavorites} className="btn btn-outline">Back to Quotes</button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map(element => (
                        <div className="card bg-base-100 shadow-xl" key={element.id}>
                        <div className="card-body">
                            <h2 className="card-title">Favorite Quote</h2>
                            <p className="text-lg italic">"{element.content}"</p>
                            <p className="text-sm text-right">- {element.author}</p>
                            <button onClick={()=>{handleDeleteFavorite(element.id)}} className="btn btn-error">delete</button>
                        </div>
                        </div>
                    ))}
                    </div>
                    {favorites.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-lg">No favorites yet. Like some quotes to see them here!</p>
                    </div>
                    )}
                </div>
                ) : (
                    <div className="card bg-base-100 w-96 shadow-xl">
                <div className="card-body">
                    
                    {isloading ? (
                        <div className="flex justify-center items-center">
                            <span className="loading loading-spinner loading-lg"></span>
                            <p className="ml-2">Loading quote...</p>
                        </div>
                        ) :
                        (<div>
                            <h2 className="card-title">Quote of the Day</h2>
                            <p className="text-lg italic">"{fetchedQuote.content}"</p>
                            <p className="text-sm text-right">- {fetchedQuote.author}</p>
                        </div>)}
                    
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary" onClick={fetcheQuote}>Get New Quote</button>
                        <button disabled={fetchedQuote.favorite} onClick={handleFavorite} className="btn">
                             <svg xmlns="http://www.w3.org/2000/svg" fill={fetchedQuote.favorite ? "purple" : "none"} viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor" className="size-[1.2em]"><path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                                Like
                        </button>
                    </div>
                </div>
            </div>



            )}
            
        </div>)
    
    

  
}

export default Quotes