exports.dashboard = (req, res) => {

    res.json({
        message: "Bienvenido al Dashboard 🔥",
        user: {
            id: req.user.id,
            email: req.user.email
        }
    });

};