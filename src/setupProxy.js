const {createProxyMiddleware} = require("http-proxy-middleware");

const rewriteFn = function (path, req) {
	console.log(path)
	if(path.match('^/index.php/')){
		path = "/index.php/"
	}
  };
module.exports = function (app){
	app.use("/index.php/",
	createProxyMiddleware({
		target: "http://localhost:8000",
		changeOrigin: true,
		pathRewrite: rewriteFn
	})
	);
};

