

export const checkkFile = (req, res, next) => {
    if (req.file && req.cloudinary) {
        req.body.image = req.cloudinary.url
        req.body.public_id=req.cloudinary.public_id
        next()
    } else {
        next()
    }
}



