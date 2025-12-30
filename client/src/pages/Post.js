import React, { useEffect } from 'react';
import { useParams } from "react-router-dom";

function Post(){
	let { id } = useParams();

	useEffect(() => {

	});

	return(
		<div>
			{id}
		</div>
	);
}

export default Post;