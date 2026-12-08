const args=process.argv

let returnCode=0
if(args.length >2) {
    const r=Number(args[2])
    returnCode=isNaN(r)?0:r
}

var crsResult = {
    returncode: returnCode,
    stdout: "",
    start_timestamp_ms: Date.now(),
    value: returnCode+1,
    end_timestamp_ms: Date.now(),
    stderr: "",
    message: `Return Code is ${returnCode}`,
};


console.info(JSON.stringify(crsResult, null, 2));
