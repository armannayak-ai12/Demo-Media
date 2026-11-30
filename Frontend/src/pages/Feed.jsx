import React ,{useState} from 'react'

function Feed(){
    const[posts,setPosts] = useState([
        
            {
  _id: ObjectId('6b01baf59f23ca4b24f5d181'),
  image: 'https://ik.imagekit.io/krixd5ldg/image_CI4nXuaos.jpg',
  caption: 'test_caption',
  
}
        

    ])
  return (
    <section className='feed-section'>
    {
        posts.length > 0 ?(
            posts.map( (post)  => (
                <div key={posts._id} className='post-card'>
                    <img src={posts.image} alt={posts.caption} />
                    <p>{posts.caption}</p>
                </div>
            ) )
        ):(
            <h1>No posts available</h1>
        )
    }
    </section>
  )
}

export default Feed