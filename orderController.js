const order = require('./orderModel')
exports.newOrderController = async (req, res) => {
  console.log("inside project controller");
  const { Fname,productID,productName,phone, address,country,
quant,total,pay} = req.body;
const userId = req.userId


  try {
    const newOrder = new order({ Fname,productID,productName,phone, address,country,
quant,total,userId,pay});

    await newOrder.save();
    res.status(200).json(newOrder);
  } catch (err) {
    console.error(err);
    res.status(401).json(err)
  }
}
exports.getAllOrdersController=async(req,res)=>{

 

  try{
    const getOrder=await order.find()
    res.status(200).json(getOrder)
  }
  catch(err){
    res.status(401).json(err)
    
  }

}

exports.confirmOrderController = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedProperty = await order.findByIdAndUpdate(
      id,
      { status: 'confirmed' },
      { new: true }
    );

 

    res.status(200).json(updatedProperty );
  } catch (err) {
    res.status(500).json(err);
  }
};