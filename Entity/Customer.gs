package Entity

class Customer {
  var data : Map<Policy,Map<Adjuster,Claim>>
  construct(){
    data=new HashMap<Policy,Map<Adjuster,Claim>>()
  }
  construct(p:Policy,c:Claim,a:Adjuster){
    this()
    var innerMap = new HashMap<Adjuster, Claim>()
    innerMap.put(a, c)
    data.put(p, innerMap)
  }

  function addPolicy(p: Policy): void {
    if (!data.containsKey(p)) {
      data.put(p, new HashMap<Adjuster, Claim>())
    }
  }
  function getClaim(p:Policy):Claim{
    var x : Map<Adjuster,Claim> = data.get(p)
    for( j in x.entrySet()){
      return j.getValue()
    }
    return null
  }
  function getAdjsuter(p:Policy):Adjuster{
    var x : Map<Adjuster,Claim> = data.get(p)
    if (x == null or x.isEmpty()) {
      print("No adjusters found for policy: " + p)
      return null
    }
    for( j in x.entrySet()){
      return j.getKey()
    }
    return null
  }
  function getPolicies():void{
    //look for the claim status I want to get the claim which have this id and return the status
    print("Policies of the customer\n")
    for(i in data.entrySet()){
      print(i.getKey().getPolicyType());

    }
  }
  function getPolicy(id : int):Policy{
    //look for the claim status I want to get the claim which have this id and return the status
    for(i in data.entrySet()) {
        if(i.getKey().getPolicyID()==id){
          return i.getKey()
        }

      }
    return new Policy();
  }
  function addingAdjsuter(p:Policy,a:Adjuster,c:Claim): void{
  //  print("In adding adjuster")
    for(i in data.entrySet()){
      var value = data.get(p)
      if (value == null) {
        print("No inner map found — creating one")
        value = new HashMap<Adjuster, Claim>()
        data.put(p, value)
      }

      data.get(p).put(a, c)
    }
  }
  function getAdjusterwithID(id : int):Adjuster{
    //look for the claim status I want to get the claim which have this id and return the status
    for(i in data.entrySet()){
      var x: Map<Adjuster,Claim>= i.getValue()
      for(j in x.entrySet()){
        if(j.getValue().getClaimId()==id){
          return j.getKey()
        }
      }

    }
    return null
  }
  function getClaimwithID(id : int):Claim{
    //look for the claim status I want to get the claim which have this id and return the status
    for(i in data.entrySet()){
      var x: Map<Adjuster,Claim>= i.getValue()
      for(j in x.entrySet()){
        if(j.getValue().getClaimId()==id){
          return j.getValue()
        }
      }

    }
    return null
  }


}