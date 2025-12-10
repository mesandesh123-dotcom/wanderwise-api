import{Schema,model} from mongoose
const ExpensesSchema=new Schema({
    name:{
        type:String,
        required:true,
    },
    amount:{
        type: Number,
        required:true,
    },
    date:{
        type: Date,
        required: true,
    },
});

const BudgetSchema =new Schema ({
    total:{
        type :Number,
        required :true,
    },
    spent:{
        type:Number,
        required :true,
    },
    
    expenses :[ExpensesSchema],
    
});
const TRIP= new Schema ({
    user:{
        type : Schema.Types.ObjectId,
        ref: "User",
        required:true,

    },
    title:{
        type:String,
        required:true,
        trim:true,
    },
    description: {
        type:String,
    },
    startDate:{
        type:Data,
        required:true,
    },
    endDate :{
        type:Date,
        required:true,
    },
    destination:[
        {
            type:String,
            required:true,
            trim:true,
        },
    ],

});
const Trip=model("Trip",TripSchema);
export default Trip;