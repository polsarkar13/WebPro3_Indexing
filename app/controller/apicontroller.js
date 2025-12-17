const statuscode = require ("../helper/statuscode");
const apitestmodel = require("../model/apitestmodel");

class apiController {

    async createUser (req,res){
        try{
        
  const {username ,email ,firstName ,lastName ,tags ,description ,location,
    status}=req.body

      const newUser = await apitestmodel.create({
        username,
        email,
        firstName,
        lastName,
        tags,
        description,
        location,
        status, 
      })
     
      console.log("User :", newUser)

         res.status(statuscode.CREATED).json({
        status: true,
        message: "New product data successfully created",
        data: newUser,
      });

        }
        catch(error){
            res.status(statuscode.BAD_REQUEST).json({
                status:false,
                message:error.message,
            })
        }
    }



  async checkhealth (req, res) {
  res.send("OK");
};


async userList (req,res){

  try{

    const {status,location,tags}=req.query;

    let filterthings ={};

    if(status){
      filterthings.status = status;
    }
   
    if(location){
      filterthings.location = location;
    }
    if(tags){
      filterthings.tags = tags;
    }

    const users = await apitestmodel.find(filterthings);

    res.status(statuscode.OK).json({
      status: true,
      message: "Users fetched successfully",
      data: users,
    });
   
     

  }catch(error){
            res.status(statuscode.BAD_REQUEST).json({
                status:false,
                message:error.message,
            })
        }       
}


 async searchUser(req, res) {
    try {
      const { text, lng, lat, distance, tag } = req.query;
      let query = {};

      if (text) {
        query.$text = { $search: text };
      }

      if (tag) {
        query.tags = tag;
      }

      if (lng && lat) {
        query.location = {
          $near: {
            $geometry: {
              type: "Point",
              coordinates: [parseFloat(lng), parseFloat(lat)],
            },
            $maxDistance: parseInt(distance) || 5000,
          },
        };
      }

      const userResult = await apitestmodel.find(query);

      return res.status(statuscode.OK).json({
        status: true,
        message: "Search results fetched successfully",
        data: userResult,
      });
    }catch(error){
            res.status(statuscode.BAD_REQUEST).json({
                status:false,
                message:error.message,
            })
        }   
  }


}




module.exports = new apiController();