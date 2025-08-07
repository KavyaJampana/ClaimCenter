package Entity

class Adjuster {
  var id : int
  var name : String
  var ListOfAdjuster : List<Adjuster>
  var number : long
  var filledStatus : boolean
  construct(){
    ListOfAdjuster=new LinkedList<Adjuster>()
  }
  construct(idParam:int,nameParam:String,numberParam:long){
    this.id=idParam
    this.name=nameParam
    this.number=numberParam
  }
  function addAdjuster(i : Adjuster): void{
    ListOfAdjuster.add(i)
  }
   function filled(customer:Customer):void{
      filledStatus=true;
  }

  function getRandomAdjuster():Adjuster{
    var rand = new java.util.Random()
    return ListOfAdjuster.get(rand.nextInt(ListOfAdjuster.size()))
  }
  function getAdjustorName():String{
    return name;
  }
  function changeClaimStatus(c:Claim,s:String):void{
    c.setStatus(s)
  }
  function getNumberOfAdjuster():long{
    return this.number
  }
}