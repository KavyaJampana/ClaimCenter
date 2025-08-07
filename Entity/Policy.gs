package Entity

class Policy {
  var policyType : String
  var policyId : int
  var insuredName : String
  var expirationDate : Date
  var effectiveDate : Date
  var typePolicy: List<Policy>
  construct(){
    typePolicy=new LinkedList<Policy>()
  }
  construct(policyidparam:int,policyTypeParam : String){
   this.policyId=policyidparam
    this.policyType=policyTypeParam
    //typePolicy.add()
  }
  construct(insuredNameParam : String, expirationDateParam : Date, effectiveDateParam : Date, policyTypeParam : String ){
    this.insuredName=insuredNameParam
    this.expirationDate=expirationDateParam
    this.effectiveDate=effectiveDateParam
    this.policyType=policyTypeParam
  }
  function isActive(onDate : Date): boolean{
    return (onDate >= effectiveDate) and (onDate <= expirationDate)
  }
  function addPolicies(p:Policy):void{
    typePolicy.add(p)
  }
  function printPolicies(): void{
    for(i in typePolicy){
      print(i.getPolicyType())
    }
  }
  function getPolicy(number : int): Policy{
    return typePolicy.get(number)
  }
  function getPolicyType(): String{
    return this.policyType
  }
  function getPolicyID():int{
    return this.policyId
  }


}