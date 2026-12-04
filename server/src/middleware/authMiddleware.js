import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        if (!authorization?.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authentication required"
            });
        }

        const token = authorization.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET,
            {
                issuer: "nock-api",
                audience: "nock-client"
            }
        );

        req.user = {
            id: decoded.sub,
            email: decoded.email
        };

        next();

    } catch {
        return res.status(401).json({
            message: "Invalid or expired access token"
        });
    }
};

export default authMiddleware;