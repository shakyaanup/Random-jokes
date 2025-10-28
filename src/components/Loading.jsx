import React from "react"

const Loading = () => {
	return (
		<div className="flex flex-col gap-2 min-w-xs">
			<div className="h-4 bg-gray-300"></div>
			<div className="h-4 bg-gray-300 w-2/3"></div>
			<div className="h-4 bg-gray-300 w-1/2"></div>
		</div>
	);
}

export default Loading;