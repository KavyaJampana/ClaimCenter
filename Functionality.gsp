uses Entity.Claim
uses Entity.Policy
uses Services.ValidationClaim
uses Reading.InputReading
uses Entity.Customer
uses Entity.Adjuster
// Adding different policies in to system

static var obj1=new Policy()
static var customer1=new Customer()
static var adjusterObj=new Adjuster()
adjusterObj.addAdjuster(new Adjuster(1,"Kavya",3093727))
adjusterObj.addAdjuster(new Adjuster(2,"Dan",3423423))
adjusterObj.addAdjuster(new Adjuster(3,"Sam",3096388237))
adjusterObj.addAdjuster(new Adjuster(4,"Mike",30937839))
obj1.addPolicies(new Policy(1,"1.Auto Policy"))
obj1.addPolicies(new Policy(2,"2.Homeowners Policy"))
obj1.addPolicies(new Policy(3,"3.Commercial Property Policy"))
obj1.addPolicies(new Policy(4,"4.Workers’ Compensation Policy"))
function Menu() : void{
    print("1. File the Claim")
    print("2. Retrieve the Status of Claim ")
    print("3. Contact Adjuster")
    print("5. Exit")
}
function ClaimReport(c : Claim){
    print("\n--------Deatils of the Claim------------\n ")
    print("ID of the Claim : "+c.getClaimId())
    print("Name of the customer : "+c.getCustomerName())
    print("lossDate of the Claim : "+c.getLossDate())
    print("Policy Type : "+c.getPolicy().getPolicyType())
    print("Adjuster Name :"+c.getAdjuster().getAdjustorName())
    //notes should be done
}
function filingTheClaim():void{
    customer1.getPolicies()
    var underPolicyClaim=InputReading.readInputInt("Your Policies are in which you want to file a claim")
    var pobj=customer1.getPolicy(underPolicyClaim)
    var inputloaddDate=InputReading.readDate("Date of event \"yyyy-MM-dd\"")
    var inputName=InputReading.readInputString("Enter the name of Customer")
    print("Looking for adjuster......\n")
    var a=adjusterObj.getRandomAdjuster()
    var c=new Claim(inputloaddDate,inputName,pobj,a)
    customer1.addingAdjsuter(pobj, adjusterObj.getRandomAdjuster(), c)
    customer1.getAdjsuter(pobj).filled(customer1)
    ClaimReport(customer1.getClaim(pobj))


}
function retrieveTheStatus():void{
    var claimId = InputReading.readInputInt("Enter the claim Id")
    var underPolicyClaim=InputReading.readInputInt("In which Policy you wan file the claim")
    var pobj=customer1.getPolicy(underPolicyClaim)
    if(customer1.getClaim(pobj)==null){
        print("----You dont have any claim for this policy----")
        return
    }
    changingTheStatusByAdjuster(claimId, pobj)
    print(customer1.getClaimwithID(claimId).getStatus())
}
function changingTheStatusByAdjuster(id:int,pobj : Policy):void{
    customer1.getAdjsuter(pobj).changeClaimStatus(customer1.getClaim(pobj),"In progress")
    print(customer1.getClaimwithID(id).getStatus())
    try {
        java.lang.Thread.sleep(5000)  // 5000 milliseconds = 5 seconds
    } catch (e : java.lang.InterruptedException) {
        print("Sleep interrupted: ")
    }
    customer1.getAdjsuter(pobj).changeClaimStatus(customer1.getClaim(pobj), "Approved")
}
function contactAdjuster(){
    var claimId=InputReading.readInputInt("Enter the claim Id")
    print("Contact Number of Adjsutor")
   print( customer1.getAdjusterwithID(claimId).getNumberOfAdjuster())
}
print("Before Applying for Claim customer need to take the policy")
print("The available Policies")
obj1.printPolicies()
var select=InputReading.readInputInt("\nWhich Policies you wan take- Enter 6 if you are done")
while(select!=6){
    customer1.addPolicy(obj1.getPolicy(select-1))
    print("Do you wan add any other policies")
    select=InputReading.readInputInt("Which Policies you wan take- Enter 6 if you are done")
}
print("***WELCOME TO CLAIM CENTER***")
Menu()
var input= InputReading.readInputInt("Enter the Choice")

while(input!=6){
    if(input==1){
        filingTheClaim();
    }
    if(input==2){
        retrieveTheStatus();

    }
    if(input==3){
        contactAdjuster();
    }
    print("\n")
    Menu()
    input= InputReading.readInputInt("\nEnter the Choice")
}
print("ThankYou for using Claim Center")









