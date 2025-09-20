import "./Home.css";

function Home(props){

    console.log("Home props :", props.data)

    return (
        <>
            <h3>Home</h3>
                <div className="productSection">
                    <div className="productWrapper">
                        <div className="cartIcon">
                            <span>{props.data.length}</span>
                            <img src="https://static.vecteezy.com/system/resources/previews/001/504/962/non_2x/shopping-cart-icon-free-vector.jpg" />
                        </div>
                        <div className="prodcutInfo">
                            <div className="prodcutImage">
                                <img src="https://www.google.com/imgres?q=car%20image&imgurl=https%3A%2F%2Fmedia.architecturaldigest.com%2Fphotos%2F66a914f1a958d12e0cc94a8e%2F16%3A9%2Fw_1280%2Cc_limit%2FDSC_5903.jpg&imgrefurl=https%3A%2F%2Fwww.architecturaldigest.com%2Fstory%2Fi-test-drove-lamborghinis-dollar600000-car-heres-what-i-thought-of-their-most-powerful-car-ever&docid=nh70ZPd76z93PM&tbnid=EcSuPtUAausBEM&vet=12ahUKEwjGs8uC3LmPAxWtulYBHdWOHkAQM3oECBQQAA..i&w=1280&h=720&hcb=2&ved=2ahUKEwjGs8uC3LmPAxWtulYBHdWOHkAQM3oECBQQAA" />
                            </div>
                            <div className="prodcutDesc">                            
                                <div className="prodcutDetails">
                                Name : Car 1<br/>
                                price : 1699999 Rs
                                </div>
                                <div className="addToCart">
                                <button onClick={()=>props.addToCartHandler({productName:"car 1",productPrice:1699999})}>Add To Cart</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
        </>
    )
}

export default Home;