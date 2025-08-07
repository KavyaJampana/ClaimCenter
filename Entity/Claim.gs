package Entity

//uses org.jcp.xml.dsig.internal.dom.Policy

class Claim {
  static var ClaimNumber : int
  var lossDate : Date
  var insuredName : String
  var policy : Policy
  var adjuster : Adjuster
  var notes : List<String> = {}
  var status : String
  construct(){

  }
  construct(lossDateParam : Date, insuredNameParam : String, policyParam : Policy, adjusterParam : Adjuster){
    this.ClaimNumber++;
    this.lossDate=lossDateParam
    this.insuredName=insuredNameParam
    this.policy=policyParam
    this.adjuster=adjusterParam
    notes=new LinkedList<String>();
  }
  function setStatus(statusParam : String):void{
    this.status=statusParam
  }
  function addNotes(sampleDes : String): void{
    notes.add(sampleDes)
  }
  function getClaimId(): int{
    return this.ClaimNumber
  }
  function getStatus():String{
    return this.status;
  }
  function getLossDate():Date{
    return this.lossDate;
  }
  function getCustomerName():String{
    return this.insuredName;
  }
  function getPolicy():Policy{
    return policy
  }
  function getAdjuster():Adjuster{
    return adjuster
  }
  function gettingStatusID(k : int):String{
    if(k==getClaimId()){
      return getStatus()
    }
    return "Claim id is incorrect"
  }

}