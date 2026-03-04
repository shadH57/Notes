import ratelimit from "../config/upstash.js"


const rateLimiter = async (req,res,next) => {
    try{
        const {success} = await ratelimit.limit('my-limit-key')
        //insted of my-limit-key we can use user_id wheen we have users

        if (!success) {
            return res.status(429).json({message: "too many request please try again later"})
        }

        next()

    } catch(error) {
        console.error("rate limit error", error);
        next(error)
    }
}

export default rateLimiter