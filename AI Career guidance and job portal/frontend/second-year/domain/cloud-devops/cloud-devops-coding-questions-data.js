/**
 * ====================================================================
 * CLOUD COMPUTING & DEVOPS ENGINEERING - 100 CODING PRACTICE PROBLEMS
 * 100 Authentic, Real-World Practical Problems for 2nd Year B.Tech Students
 * Categories: Linux, Python Automation, Docker, K8s, Terraform, CI/CD, SRE
 * ====================================================================
 */

window.CLOUD_DEVOPS_CODING_100_PROBLEMS = [
  {
    "id": 1,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Web Server Log 500 Error Extractor",
    "statement": "Given a list of HTTP access log lines, filter and count all occurrences of HTTP status code 500 (Internal Server Error).",
    "hint": "Split each log line by whitespace, extract the HTTP response status code (parts[7]), and count how many times '500' appears.",
    "starter_code": "def count_server_errors(log_lines):\n    count = 0\n    for line in log_lines:\n        parts = line.strip().split()\n        if len(parts) >= 8 and parts[7] == \"500\":\n            count += 1\n    return count\n\nsample_logs = [\n    '192.168.1.10 - - [27/Oct/2026:10:00:00] \"GET /api/v1/health HTTP/1.1\" 200 120',\n    '192.168.1.11 - - [27/Oct/2026:10:00:01] \"POST /api/v1/checkout HTTP/1.1\" 500 532',\n    '192.168.1.12 - - [27/Oct/2026:10:00:02] \"GET /static/logo.png HTTP/1.1\" 200 4500',\n    '192.168.1.13 - - [27/Oct/2026:10:00:03] \"POST /api/v1/checkout HTTP/1.1\" 500 512'\n]\nprint(count_server_errors(sample_logs))",
    "test_cases": [
      {
        "input": "",
        "expected": "2"
      }
    ]
  },
  {
    "id": 2,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Disk Usage Warning Threshold Notifier",
    "statement": "Write a function that accepts disk mount names and usage percentages, returning all mounts exceeding the 80% critical warning threshold.",
    "hint": "Iterate over disk metrics dictionary, check if usage percentage is strictly greater than 80, and sort or list the partition names.",
    "starter_code": "def check_disk_thresholds(partitions, threshold=80):\n    alert_mounts = []\n    for mount, usage in partitions.items():\n        if usage > threshold:\n            alert_mounts.append(mount)\n    return sorted(alert_mounts)\n\ndisk_stats = {\"/\": 65, \"/var\": 88, \"/data\": 92, \"/tmp\": 30}\nprint(check_disk_thresholds(disk_stats))",
    "test_cases": [
      {
        "input": "",
        "expected": "['/data', '/var']"
      }
    ]
  },
  {
    "id": 3,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Linux Octal File Permission Formatter",
    "statement": "Convert standard 3-digit octal permissions (e.g., 755 or 644) into human-readable symbolic representation (e.g., rwxr-xr-x).",
    "hint": "Map digits 0-7 to binary permissions: 4=r, 2=w, 1=x. Combine mappings for Owner, Group, and Others.",
    "starter_code": "def octal_to_symbolic(octal_code):\n    perm_map = {\n        '0': '---', '1': '--x', '2': '-w-', '3': '-wx',\n        '4': 'r--', '5': 'r-x', '6': 'rw-', '7': 'rwx'\n    }\n    oct_str = str(octal_code)\n    return \"\".join(perm_map.get(d, '---') for d in oct_str)\n\nprint(octal_to_symbolic(755))",
    "test_cases": [
      {
        "input": "",
        "expected": "rwxr-xr-x"
      }
    ]
  },
  {
    "id": 4,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "Top 3 High-Frequency Client IP Finder",
    "statement": "Parse access logs and identify the top 3 IP addresses generating the highest traffic requests to combat DDoS attacks.",
    "hint": "Use a frequency dictionary or Counter to count IP occurrences, then extract the top 3 sorted by frequency descending.",
    "starter_code": "from collections import Counter\n\ndef top_traffic_ips(log_lines, top_n=3):\n    ips = [line.split()[0] for line in log_lines if line.strip()]\n    counts = Counter(ips)\n    return [ip for ip, _ in counts.most_common(top_n)]\n\nlogs = [\n    \"10.0.0.1 GET /\", \"10.0.0.2 GET /\", \"10.0.0.1 GET /\",\n    \"10.0.0.3 GET /\", \"10.0.0.1 GET /\", \"10.0.0.2 GET /\",\n    \"10.0.0.4 GET /\", \"10.0.0.2 GET /\"\n]\nprint(top_traffic_ips(logs, 2))",
    "test_cases": [
      {
        "input": "",
        "expected": "['10.0.0.1', '10.0.0.2']"
      }
    ]
  },
  {
    "id": 5,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "System Zombie & Orphan Process Detector",
    "statement": "Given a list of process records (PID, PPID, Status), identify all zombie processes (status 'Z') and orphan processes (PPID=1).",
    "hint": "Filter processes with status=='Z' into zombie list, and processes whose PPID is 1 (init/systemd parent) into orphan list.",
    "starter_code": "def detect_abnormal_processes(process_table):\n    zombies = []\n    orphans = []\n    for proc in process_table:\n        pid, ppid, status = proc[\"pid\"], proc[\"ppid\"], proc[\"status\"]\n        if status == \"Z\":\n            zombies.append(pid)\n        elif ppid == 1 and pid != 1:\n            orphans.append(pid)\n    return {\"zombies\": sorted(zombies), \"orphans\": sorted(orphans)}\n\ntable = [\n    {\"pid\": 1, \"ppid\": 0, \"status\": \"S\"},\n    {\"pid\": 104, \"ppid\": 1, \"status\": \"S\"},\n    {\"pid\": 205, \"ppid\": 104, \"status\": \"Z\"},\n    {\"pid\": 308, \"ppid\": 1, \"status\": \"R\"}\n]\nprint(detect_abnormal_processes(table))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'zombies': [205], 'orphans': [104, 308]}"
      }
    ]
  },
  {
    "id": 6,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Log Archiver Timestamp File Formatter",
    "statement": "Construct an automated backup archive filename formatted as 'backup_{service}_{YYYYMMDD_HHMMSS}.tar.gz'.",
    "hint": "Use string formatting with zero-padded year, month, day, hour, minute, second.",
    "starter_code": "def format_archive_filename(service_name, timestamp_parts):\n    year, month, day, hour, minute, second = timestamp_parts\n    ts_str = f\"{year:04d}{month:02d}{day:02d}_{hour:02d}{minute:02d}{second:02d}\"\n    return f\"backup_{service_name}_{ts_str}.tar.gz\"\n\nprint(format_archive_filename(\"nginx\", [2026, 10, 27, 18, 30, 0]))",
    "test_cases": [
      {
        "input": "",
        "expected": "backup_nginx_20261027_183000.tar.gz"
      }
    ]
  },
  {
    "id": 7,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "Cron Schedule Expression Validator",
    "statement": "Validate a 5-field standard cron string: minute (0-59), hour (0-23), day of month (1-31), month (1-12), day of week (0-6).",
    "hint": "Split expression into 5 parts. Check if wildcards '*' or valid integer bounds are respected.",
    "starter_code": "def is_valid_cron_field(val, min_val, max_val):\n    if val == \"*\":\n        return True\n    if val.isdigit():\n        num = int(val)\n        return min_val <= num <= max_val\n    return False\n\ndef validate_cron_expression(cron_str):\n    fields = cron_str.strip().split()\n    if len(fields) != 5:\n        return False\n    bounds = [(0, 59), (0, 23), (1, 31), (1, 12), (0, 6)]\n    return all(is_valid_cron_field(f, b[0], b[1]) for f, b in zip(fields, bounds))\n\nprint(validate_cron_expression(\"*/5 2 * * 1\"))  # testing wildcard or ints\nprint(validate_cron_expression(\"30 4 15 10 5\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "False\nTrue"
      }
    ]
  },
  {
    "id": 8,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Linux User Group Membership Resolver",
    "statement": "Given a Linux /etc/group mapping of groups to member usernames, check if a given user has 'sudo' or 'wheel' administrative access.",
    "hint": "Check if user exists in the members list of group 'sudo' or 'wheel'.",
    "starter_code": "def has_admin_privileges(groups_db, username):\n    admin_groups = {\"sudo\", \"wheel\", \"admin\"}\n    for grp in admin_groups:\n        if grp in groups_db and username in groups_db[grp]:\n            return True\n    return False\n\netc_group = {\n    \"devops\": [\"alice\", \"bob\"],\n    \"sudo\": [\"alice\", \"vinoth\"],\n    \"docker\": [\"alice\", \"bob\", \"charlie\"]\n}\nprint(has_admin_privileges(etc_group, \"alice\"))\nprint(has_admin_privileges(etc_group, \"charlie\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 9,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "Subnet Mask to CIDR Prefix Converter",
    "statement": "Convert standard IPv4 dotted subnet masks (e.g., '255.255.255.0' or '255.255.0.0') into CIDR integer prefix notation (e.g., 24 or 16).",
    "hint": "Convert each octet to an 8-bit binary string and count the total number of '1' bits.",
    "starter_code": "def subnet_to_cidr(netmask_str):\n    octets = [int(o) for o in netmask_str.split(\".\")]\n    binary_str = \"\".join(f\"{o:08b}\" for o in octets)\n    return binary_str.count(\"1\")\n\nprint(subnet_to_cidr(\"255.255.255.0\"))\nprint(subnet_to_cidr(\"255.255.240.0\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "24\n20"
      }
    ]
  },
  {
    "id": 10,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Hard",
    "title": "Nginx Request Rate Limiting Simulator",
    "statement": "Implement a leaky-bucket or sliding window rate limiter: reject requests if an IP exceeds max_requests within a 60-second window.",
    "hint": "Track timestamps of requests per IP. Prune entries older than current_time - 60, then compare count to limit.",
    "starter_code": "def is_request_allowed(ip, timestamp, ip_history, max_req=3, window=60):\n    if ip not in ip_history:\n        ip_history[ip] = []\n    # Prune old\n    ip_history[ip] = [t for t in ip_history[ip] if timestamp - t < window]\n    if len(ip_history[ip]) < max_req:\n        ip_history[ip].append(timestamp)\n        return True\n    return False\n\nhistory = {}\nprint(is_request_allowed(\"10.0.0.1\", 100, history))\nprint(is_request_allowed(\"10.0.0.1\", 110, history))\nprint(is_request_allowed(\"10.0.0.1\", 120, history))\nprint(is_request_allowed(\"10.0.0.1\", 130, history))  # 4th request in window",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nTrue\nTrue\nFalse"
      }
    ]
  },
  {
    "id": 11,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "Systemd Service Status State Parser",
    "statement": "Parse standard 'systemctl is-active' output strings and classify service state as 'RUNNING', 'DEGRADED', or 'DEAD'.",
    "hint": "Match 'active' -> RUNNING, 'activating' or 'reloading' -> DEGRADED, 'inactive' or 'failed' -> DEAD.",
    "starter_code": "def parse_systemd_state(state_str):\n    state_str = state_str.strip().lower()\n    if state_str == \"active\":\n        return \"RUNNING\"\n    elif state_str in (\"activating\", \"reloading\"):\n        return \"DEGRADED\"\n    return \"DEAD\"\n\nprint(parse_systemd_state(\"active\"))\nprint(parse_systemd_state(\"failed\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "RUNNING\nDEAD"
      }
    ]
  },
  {
    "id": 12,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "SSH Authorized Keys Duplicate Remover",
    "statement": "Filter and deduplicate an ssh authorized_keys file while preserving valid key comment labels and order.",
    "hint": "Extract key strings (algorithm + base64 content), track seen keys in a set, and return distinct keys.",
    "starter_code": "def clean_authorized_keys(key_lines):\n    seen = set()\n    cleaned = []\n    for line in key_lines:\n        line = line.strip()\n        if not line or line.startswith(\"#\"):\n            continue\n        parts = line.split()\n        if len(parts) >= 2:\n            key_body = parts[1]\n            if key_body not in seen:\n                seen.add(key_body)\n                cleaned.append(line)\n    return cleaned\n\nkeys = [\n    \"ssh-rsa AAAAB3NzaC1yc2E dev@laptop\",\n    \"ssh-rsa AAAAB3NzaC1yc2E dev@home\",\n    \"ssh-ed25519 AAAAC3NzaC1lZDI admin@bastion\"\n]\nprint(len(clean_authorized_keys(keys)))",
    "test_cases": [
      {
        "input": "",
        "expected": "2"
      }
    ]
  },
  {
    "id": 13,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Easy",
    "title": "RAM Usage Saturation Percentage Calculator",
    "statement": "Given MemTotal and MemAvailable in kilobytes from /proc/meminfo, calculate used RAM percentage rounded to 2 decimal places.",
    "hint": "Used = MemTotal - MemAvailable. Percentage = (Used / MemTotal) * 100.",
    "starter_code": "def calculate_ram_usage(mem_total_kb, mem_avail_kb):\n    used = mem_total_kb - mem_avail_kb\n    pct = (used / mem_total_kb) * 100.0\n    return round(pct, 2)\n\nprint(calculate_ram_usage(16384000, 4096000))",
    "test_cases": [
      {
        "input": "",
        "expected": "75.0"
      }
    ]
  },
  {
    "id": 14,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Hard",
    "title": "Linux Inode Exhaustion Scanner",
    "statement": "Given a mapping of directories to used inodes and total inodes, detect directories that have exhausted 90% or more inodes.",
    "hint": "Calculate inode usage percentage for each path, filter paths where pct >= 90.0, and return formatted alert strings.",
    "starter_code": "def scan_inode_exhaustion(filesystems):\n    critical_alerts = []\n    for fs, stats in filesystems.items():\n        used, total = stats[\"used_inodes\"], stats[\"total_inodes\"]\n        pct = (used / total) * 100.0\n        if pct >= 90.0:\n            critical_alerts.append(f\"INODE ALERT: {fs} at {pct:.1f}%\")\n    return sorted(critical_alerts)\n\ndata = {\n    \"/\": {\"used_inodes\": 950000, \"total_inodes\": 1000000},\n    \"/home\": {\"used_inodes\": 200000, \"total_inodes\": 500000}\n}\nprint(scan_inode_exhaustion(data))",
    "test_cases": [
      {
        "input": "",
        "expected": "['INODE ALERT: / at 95.0%']"
      }
    ]
  },
  {
    "id": 15,
    "category": "linux_bash",
    "category_name": "Linux & Shell Scripting",
    "difficulty": "Medium",
    "title": "Env Var File (.env) Variable Expander",
    "statement": "Parse key=value pairs in a .env file format, ignoring comments (#) and substituting already defined variables like $PORT.",
    "hint": "Split by '=' on first occurrence, strip quotes, and resolve nested variable references.",
    "starter_code": "def parse_env_file(env_lines):\n    env_vars = {}\n    for line in env_lines:\n        line = line.strip()\n        if not line or line.startswith(\"#\") or \"=\" not in line:\n            continue\n        key, val = line.split(\"=\", 1)\n        key, val = key.strip(), val.strip().strip('\"'')\n        for k, v in env_vars.items():\n            val = val.replace(f\"${k}\", v)\n        env_vars[key] = val\n    return env_vars\n\nlines = [\n    \"HOST=0.0.0.0\",\n    \"PORT=8080\",\n    \"URL=http://$HOST:$PORT/health\"\n]\nprint(parse_env_file(lines)[\"URL\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "http://0.0.0.0:8080/health"
      }
    ]
  },
  {
    "id": 16,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "AWS S3 Stale Object Expirator",
    "statement": "Given a list of S3 object metadata dictionaries with 'Key' and 'AgeDays', return all keys older than retention_days (e.g. 30).",
    "hint": "Filter objects where obj['AgeDays'] > retention_days and return a list of object keys.",
    "starter_code": "def get_stale_s3_keys(s3_objects, retention_days=30):\n    return [obj[\"Key\"] for obj in s3_objects if obj[\"AgeDays\"] > retention_days]\n\nobjects = [\n    {\"Key\": \"logs/2026-09-01.gz\", \"AgeDays\": 56},\n    {\"Key\": \"logs/2026-10-25.gz\", \"AgeDays\": 2},\n    {\"Key\": \"backups/db-old.sql\", \"AgeDays\": 90}\n]\nprint(get_stale_s3_keys(objects, 30))",
    "test_cases": [
      {
        "input": "",
        "expected": "['logs/2026-09-01.gz', 'backups/db-old.sql']"
      }
    ]
  },
  {
    "id": 17,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "EC2 Idle Instance Cost Optimizer",
    "statement": "Given EC2 instance CPU metrics over the past 24 hours, identify all running instances whose average CPU utilization is below 5%.",
    "hint": "Compute average of CPU samples for each instance; return instance IDs where avg_cpu < 5.0.",
    "starter_code": "def identify_idle_ec2(instances_metrics):\n    idle_ids = []\n    for inst_id, cpu_readings in instances_metrics.items():\n        if cpu_readings:\n            avg_cpu = sum(cpu_readings) / len(cpu_readings)\n            if avg_cpu < 5.0:\n                idle_ids.append(inst_id)\n    return sorted(idle_ids)\n\nmetrics = {\n    \"i-0abc123\": [2.1, 3.4, 1.9, 2.5],\n    \"i-0def456\": [45.2, 55.0, 62.1],\n    \"i-0xyz789\": [4.0, 4.2, 3.8]\n}\nprint(identify_idle_ec2(metrics))",
    "test_cases": [
      {
        "input": "",
        "expected": "['i-0abc123', 'i-0xyz789']"
      }
    ]
  },
  {
    "id": 18,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "Exponential Backoff HTTP Retry Logic",
    "statement": "Implement an exponential backoff sleep delay calculation: delay = min(max_delay, base_delay * (2 ** attempt)).",
    "hint": "Use mathematical power 2^attempt, multiply by base_delay, and cap by max_delay.",
    "starter_code": "def compute_backoff_delay(attempt, base_delay=1.0, max_delay=32.0):\n    return min(max_delay, base_delay * (2 ** attempt))\n\nprint([compute_backoff_delay(i) for i in range(5)])",
    "test_cases": [
      {
        "input": "",
        "expected": "[1.0, 2.0, 4.0, 8.0, 16.0]"
      }
    ]
  },
  {
    "id": 19,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "SSL Certificate Expiry Warning Calculator",
    "statement": "Given certificate expiry epoch and current epoch, calculate days remaining. Return True if expiring within 14 days.",
    "hint": "Subtract current epoch from expiry epoch, divide by 86400 (seconds in day), and check if <= 14.",
    "starter_code": "def is_cert_expiring_soon(expiry_epoch, current_epoch, warning_days=14):\n    diff_sec = expiry_epoch - current_epoch\n    days_left = diff_sec / 86400.0\n    return days_left <= warning_days\n\nprint(is_cert_expiring_soon(1762000000, 1761000000))\nprint(is_cert_expiring_soon(1761500000, 1761000000))",
    "test_cases": [
      {
        "input": "",
        "expected": "False\nTrue"
      }
    ]
  },
  {
    "id": 20,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "AWS Resource ARN Parser",
    "statement": "Parse an AWS ARN string (arn:partition:service:region:account-id:resource-type/resource-id) into a structured dictionary.",
    "hint": "Split ARN by ':' into its 6-7 standard components and return structured dictionary.",
    "starter_code": "def parse_aws_arn(arn_str):\n    parts = arn_str.split(\":\")\n    if len(parts) < 6:\n        return {}\n    return {\n        \"partition\": parts[1],\n        \"service\": parts[2],\n        \"region\": parts[3] or \"global\",\n        \"account_id\": parts[4],\n        \"resource\": \":\".join(parts[5:])\n    }\n\narn = \"arn:aws:s3:::production-dataset-bucket\"\nprint(parse_aws_arn(arn)[\"service\"])\nprint(parse_aws_arn(arn)[\"resource\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "s3\nproduction-dataset-bucket"
      }
    ]
  },
  {
    "id": 21,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "CloudWatch Metric Alarm Evaluator",
    "statement": "Evaluate whether a list of consecutive metric data points breaches a threshold (e.g. CPU > 85 for 3 consecutive evaluation periods).",
    "hint": "Count the length of trailing data points that exceed the threshold. If trailing streak >= eval_periods, return 'ALARM', else 'OK'.",
    "starter_code": "def evaluate_cloudwatch_alarm(datapoints, threshold=85.0, eval_periods=3):\n    streak = 0\n    for val in reversed(datapoints):\n        if val >= threshold:\n            streak += 1\n            if streak >= eval_periods:\n                return \"ALARM\"\n        else:\n            break\n    return \"OK\"\n\nprint(evaluate_cloudwatch_alarm([60, 75, 89, 92, 95]))\nprint(evaluate_cloudwatch_alarm([60, 75, 89, 92, 50]))",
    "test_cases": [
      {
        "input": "",
        "expected": "ALARM\nOK"
      }
    ]
  },
  {
    "id": 22,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "AWS IAM Policy Wildcard Action Validator",
    "statement": "Security check: Return True if any statement in an AWS IAM policy allows unrestricted full admin action '*' without restrictions.",
    "hint": "Inspect Statement list, check if Action == '*' or '*' in Action, and Effect == 'Allow'.",
    "starter_code": "def has_unrestricted_wildcard_access(policy_doc):\n    for stmt in policy_doc.get(\"Statement\", []):\n        if stmt.get(\"Effect\") == \"Allow\":\n            action = stmt.get(\"Action\")\n            if action == \"*\" or (isinstance(action, list) and \"*\" in action):\n                return True\n    return False\n\npolicy = {\n    \"Version\": \"2012-10-17\",\n    \"Statement\": [{\"Effect\": \"Allow\", \"Action\": \"*\", \"Resource\": \"*\"}]\n}\nprint(has_unrestricted_wildcard_access(policy))",
    "test_cases": [
      {
        "input": "",
        "expected": "True"
      }
    ]
  },
  {
    "id": 23,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Hard",
    "title": "GitHub Webhook HMAC SHA256 Signature Validator",
    "statement": "Verify authenticity of GitHub webhook payload against an expected SHA256 hex digest using secret key.",
    "hint": "Use hmac.new(key, payload, hashlib.sha256).hexdigest() and hmac.compare_digest for constant-time comparison.",
    "starter_code": "import hmac\nimport hashlib\n\ndef verify_github_webhook(payload_bytes, secret_key, signature_header):\n    expected = \"sha256=\" + hmac.new(\n        secret_key.encode(), payload_bytes, hashlib.sha256\n    ).hexdigest()\n    return hmac.compare_digest(expected, signature_header)\n\nsecret = \"myDevOpsSecretKey\"\npayload = b'{\"ref\": \"refs/heads/main\"}'\nvalid_sig = \"sha256=\" + hmac.new(secret.encode(), payload, hashlib.sha256).hexdigest()\nprint(verify_github_webhook(payload, secret, valid_sig))\nprint(verify_github_webhook(payload, secret, \"sha256=invalidhash\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 24,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "IPv4 CIDR Usable Host Count Calculator",
    "statement": "Calculate the total number of usable host IP addresses in an IPv4 CIDR subnet (/prefix). Formula: 2^(32 - prefix) - 2.",
    "hint": "For /31 and /32 handle edge cases (2 and 1 host respectively), otherwise 2**(32 - prefix) - 2.",
    "starter_code": "def calculate_usable_hosts(cidr_prefix):\n    if cidr_prefix >= 32:\n        return 1\n    elif cidr_prefix == 31:\n        return 2\n    host_bits = 32 - cidr_prefix\n    return (2 ** host_bits) - 2\n\nprint(calculate_usable_hosts(24))\nprint(calculate_usable_hosts(28))",
    "test_cases": [
      {
        "input": "",
        "expected": "254\n14"
      }
    ]
  },
  {
    "id": 25,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "Prometheus Metric Output Text Parser",
    "statement": "Parse standard Prometheus gauge/counter plain-text exposition lines (e.g. 'http_requests_total{method=\"GET\"} 142') into dict.",
    "hint": "Extract metric name, label dictionary, and numeric float value from metric text lines.",
    "starter_code": "def parse_prometheus_metric(metric_line):\n    line = metric_line.strip()\n    if not line or line.startswith(\"#\"):\n        return None\n    name_and_labels, value_str = line.rsplit(\" \", 1)\n    if \"{\" in name_and_labels:\n        name, labels_part = name_and_labels.split(\"{\", 1)\n        labels_str = labels_part.rstrip(\"}\")\n        labels = {}\n        for item in labels_str.split(\",\"):\n            if \"=\" in item:\n                k, v = item.split(\"=\", 1)\n                labels[k.strip()] = v.strip().strip('\"')\n    else:\n        name = name_and_labels\n        labels = {}\n    return {\"name\": name, \"labels\": labels, \"value\": float(value_str)}\n\nsample = 'node_cpu_seconds_total{cpu=\"0\",mode=\"idle\"} 12450.5'\nprint(parse_prometheus_metric(sample))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'name': 'node_cpu_seconds_total', 'labels': {'cpu': '0', 'mode': 'idle'}, 'value': 12450.5}"
      }
    ]
  },
  {
    "id": 26,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "JSON/YAML Configuration Schema Sanitizer",
    "statement": "Validate that required keys ('app_name', 'port', 'db_uri') exist in configuration and 'port' is between 1024 and 65535.",
    "hint": "Check key membership and validate integer range for port.",
    "starter_code": "def validate_app_config(config_dict):\n    required = [\"app_name\", \"port\", \"db_uri\"]\n    for k in required:\n        if k not in config_dict:\n            return False, f\"Missing required key: {k}\"\n    port = config_dict[\"port\"]\n    if not isinstance(port, int) or not (1024 <= port <= 65535):\n        return False, \"Port must be integer in range 1024-65535\"\n    return True, \"Valid\"\n\nprint(validate_app_config({\"app_name\": \"payments\", \"port\": 8080, \"db_uri\": \"postgres://...\"})[0])\nprint(validate_app_config({\"app_name\": \"payments\", \"port\": 80})[0])",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 27,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "Semantic Version (SemVer) Tag Bump Generator",
    "statement": "Given a SemVer string 'MAJOR.MINOR.PATCH' (e.g., '1.4.2'), increment either 'major', 'minor', or 'patch' level correctly.",
    "hint": "Patch increments patch; minor increments minor and resets patch to 0; major increments major and resets minor & patch to 0.",
    "starter_code": "def bump_semver(version_str, bump_type):\n    major, minor, patch = map(int, version_str.split(\".\"))\n    if bump_type == \"patch\":\n        patch += 1\n    elif bump_type == \"minor\":\n        minor += 1\n        patch = 0\n    elif bump_type == \"major\":\n        major += 1\n        minor = 0\n        patch = 0\n    return f\"{major}.{minor}.{patch}\"\n\nprint(bump_semver(\"1.4.2\", \"patch\"))\nprint(bump_semver(\"1.4.2\", \"minor\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "1.4.3\n1.5.0"
      }
    ]
  },
  {
    "id": 28,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Hard",
    "title": "Microservice Dependency Cycle Detector",
    "statement": "Given a dependency map of services (service -> list of dependencies), detect if a circular deployment dependency exists using DFS.",
    "hint": "Use standard cycle detection in directed graph with 3 color states (white=0, gray=1, black=2).",
    "starter_code": "def has_circular_dependency(dep_graph):\n    visited = {}\n    def dfs(node):\n        visited[node] = 1 # Gray\n        for neighbor in dep_graph.get(node, []):\n            if visited.get(neighbor) == 1:\n                return True\n            if visited.get(neighbor) != 2:\n                if dfs(neighbor):\n                    return True\n        visited[node] = 2 # Black\n        return False\n\n    for service in dep_graph:\n        if service not in visited:\n            if dfs(service):\n                return True\n    return False\n\ngraph_valid = {\"auth\": [], \"orders\": [\"auth\"], \"payment\": [\"orders\"]}\ngraph_cycle = {\"serviceA\": [\"serviceB\"], \"serviceB\": [\"serviceC\"], \"serviceC\": [\"serviceA\"]}\nprint(has_circular_dependency(graph_valid))\nprint(has_circular_dependency(graph_cycle))",
    "test_cases": [
      {
        "input": "",
        "expected": "False\nTrue"
      }
    ]
  },
  {
    "id": 29,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Medium",
    "title": "Cloud Cost Line Item Aggregator",
    "statement": "Aggregate cloud billing records by Service (e.g. 'AmazonEC2', 'AmazonS3') and return a breakdown sorted by spend descending.",
    "hint": "Accumulate costs by service name in a dictionary, round to 2 decimals, and sort by total cost descending.",
    "starter_code": "def aggregate_cloud_spend(billing_items):\n    spend = {}\n    for item in billing_items:\n        srv = item[\"Service\"]\n        cost = item[\"AmountUSD\"]\n        spend[srv] = spend.get(srv, 0.0) + cost\n    sorted_items = sorted(spend.items(), key=lambda x: x[1], reverse=True)\n    return [(k, round(v, 2)) for k, v in sorted_items]\n\nbills = [\n    {\"Service\": \"EC2\", \"AmountUSD\": 120.50},\n    {\"Service\": \"S3\", \"AmountUSD\": 34.20},\n    {\"Service\": \"EC2\", \"AmountUSD\": 80.00},\n    {\"Service\": \"RDS\", \"AmountUSD\": 95.00}\n]\nprint(aggregate_cloud_spend(bills))",
    "test_cases": [
      {
        "input": "",
        "expected": "[('EC2', 200.5), ('RDS', 95.0), ('S3', 34.2)]"
      }
    ]
  },
  {
    "id": 30,
    "category": "python_auto",
    "category_name": "Python Cloud Automation",
    "difficulty": "Easy",
    "title": "HTTP Healthcheck Response Status Evaluator",
    "statement": "Check status code and response latency: return 'HEALTHY' if code==200 and latency < 300ms, 'DEGRADED' if 200 and >= 300ms, else 'DOWN'.",
    "hint": "Conditional evaluation of status code and response time thresholds.",
    "starter_code": "def evaluate_service_health(status_code, latency_ms):\n    if status_code == 200:\n        return \"HEALTHY\" if latency_ms < 300 else \"DEGRADED\"\n    return \"DOWN\"\n\nprint(evaluate_service_health(200, 120))\nprint(evaluate_service_health(200, 450))\nprint(evaluate_service_health(503, 50))",
    "test_cases": [
      {
        "input": "",
        "expected": "HEALTHY\nDEGRADED\nDOWN"
      }
    ]
  },
  {
    "id": 31,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Dockerfile FROM Directive Base Image Parser",
    "statement": "Extract repository name and tag from a Dockerfile FROM instruction (e.g. 'FROM python:3.12-alpine' -> ('python', '3.12-alpine')).",
    "hint": "Split FROM instruction by whitespace and ':' separator.",
    "starter_code": "def parse_base_image(from_line):\n    parts = from_line.strip().split()\n    if len(parts) >= 2:\n        image_part = parts[1]\n        if \":\" in image_part:\n            repo, tag = image_part.split(\":\", 1)\n            return repo, tag\n        return image_part, \"latest\"\n    return \"\", \"\"\n\nprint(parse_base_image(\"FROM node:20-alpine AS builder\"))\nprint(parse_base_image(\"FROM ubuntu\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "('node', '20-alpine')\n('ubuntu', 'latest')"
      }
    ]
  },
  {
    "id": 32,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Docker Memory String to Bytes Converter",
    "statement": "Convert standard container memory resource limits (e.g., '512m', '2g', '256k') into integer byte values.",
    "hint": "Check the suffix unit (k=1024, m=1024^2, g=1024^3) and multiply base number accordingly.",
    "starter_code": "def parse_docker_memory(mem_str):\n    mem_str = mem_str.strip().lower()\n    units = {'b': 1, 'k': 1024, 'm': 1024**2, 'g': 1024**3}\n    if mem_str[-1] in units:\n        val = int(mem_str[:-1])\n        return val * units[mem_str[-1]]\n    return int(mem_str)\n\nprint(parse_docker_memory(\"512m\"))\nprint(parse_docker_memory(\"2g\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "536870912\n2147483648"
      }
    ]
  },
  {
    "id": 33,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Dockerfile Security Non-Root User Auditor",
    "statement": "Scan Dockerfile instructions to ensure a non-root 'USER' directive exists before the final ENTRYPOINT/CMD instruction.",
    "hint": "Verify that a USER instruction is present and not set to 'root' or '0'.",
    "starter_code": "def has_non_root_user(dockerfile_lines):\n    user_set = False\n    for line in dockerfile_lines:\n        line = line.strip()\n        if line.startswith(\"USER \"):\n            user = line.split()[1]\n            if user not in (\"root\", \"0\"):\n                user_set = True\n    return user_set\n\nsecure_df = [\"FROM alpine\", \"RUN adduser -D appuser\", \"USER appuser\", \"CMD [\\\"./app\\\"]\"]\ninsecure_df = [\"FROM alpine\", \"CMD [\\\"./app\\\"]\"]\nprint(has_non_root_user(secure_df))\nprint(has_non_root_user(insecure_df))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 34,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": ".dockerignore Pattern Excluder",
    "statement": "Check if a given file path should be excluded from Docker build context based on simple .dockerignore patterns.",
    "hint": "Check exact matches and simple prefix/suffix patterns like '*.log' or 'node_modules/'.",
    "starter_code": "def is_docker_ignored(filepath, ignore_patterns):\n    for pattern in ignore_patterns:\n        if pattern.endswith(\"/\"):\n            if filepath.startswith(pattern) or f\"/{pattern}\" in filepath:\n                return True\n        elif pattern.startswith(\"*.\"):\n            ext = pattern[1:]\n            if filepath.endswith(ext):\n                return True\n        elif filepath == pattern:\n            return True\n    return False\n\npatterns = [\"node_modules/\", \"*.log\", \".git\"]\nprint(is_docker_ignored(\"node_modules/express/index.js\", patterns))\nprint(is_docker_ignored(\"app.log\", patterns))\nprint(is_docker_ignored(\"src/index.js\", patterns))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nTrue\nFalse"
      }
    ]
  },
  {
    "id": 35,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Docker Compose Port Mapping Parser",
    "statement": "Parse standard Compose port strings (e.g., '8080:80', '127.0.0.1:3000:3000') into (host_ip, host_port, container_port).",
    "hint": "Split port string by ':' and unpack into host interface, host port, and target container port.",
    "starter_code": "def parse_compose_port_mapping(port_spec):\n    parts = port_spec.split(\":\")\n    if len(parts) == 3:\n        return parts[0], int(parts[1]), int(parts[2])\n    elif len(parts) == 2:\n        return \"0.0.0.0\", int(parts[0]), int(parts[1])\n    return \"0.0.0.0\", int(parts[0]), int(parts[0])\n\nprint(parse_compose_port_mapping(\"8080:80\"))\nprint(parse_compose_port_mapping(\"127.0.0.1:5432:5432\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "('0.0.0.0', 8080, 80)\n('127.0.0.1', 5432, 5432)"
      }
    ]
  },
  {
    "id": 36,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Multi-Stage Dockerfile Stage Name Extractor",
    "statement": "Extract all named build stages from a multi-stage Dockerfile (e.g. 'FROM golang:1.22 AS builder').",
    "hint": "Find all lines matching 'FROM ... AS <stage_name>' and return stage names.",
    "starter_code": "def extract_multistage_names(dockerfile_lines):\n    stages = []\n    for line in dockerfile_lines:\n        parts = line.strip().split()\n        if len(parts) >= 4 and parts[0] == \"FROM\" and parts[2].upper() == \"AS\":\n            stages.append(parts[3])\n    return stages\n\ndf = [\n    \"FROM golang:1.22 AS builder\",\n    \"RUN go build -o /app\",\n    \"FROM alpine:3.19 AS runner\",\n    \"COPY --from=builder /app /app\"\n]\nprint(extract_multistage_names(df))",
    "test_cases": [
      {
        "input": "",
        "expected": "['builder', 'runner']"
      }
    ]
  },
  {
    "id": 37,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Docker Container HEALTHCHECK Status Formatter",
    "statement": "Format a Docker HEALTHCHECK command with interval, timeout, start-period, and retries parameters.",
    "hint": "Construct a standard Dockerfile instruction: HEALTHCHECK --interval=30s --timeout=5s CMD curl -f http://localhost/ || exit 1.",
    "starter_code": "def build_healthcheck_instruction(interval_s=30, timeout_s=5, retries=3, test_cmd=\"curl -f http://localhost:8080/health\"):\n    return f\"HEALTHCHECK --interval={interval_s}s --timeout={timeout_s}s --retries={retries} CMD {test_cmd} || exit 1\"\n\nprint(build_healthcheck_instruction(15, 3, 2))",
    "test_cases": [
      {
        "input": "",
        "expected": "HEALTHCHECK --interval=15s --timeout=3s --retries=2 CMD curl -f http://localhost:8080/health || exit 1"
      }
    ]
  },
  {
    "id": 38,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Docker Volume Source-Target Bind Parser",
    "statement": "Parse standard volume flag string 'source:target:mode' (e.g., '/host/data:/app/data:ro') into a dictionary.",
    "hint": "Split by ':' and map to keys 'source', 'target', and 'mode' (defaulting mode to 'rw' if omitted).",
    "starter_code": "def parse_volume_mount(vol_str):\n    parts = vol_str.split(\":\")\n    source = parts[0]\n    target = parts[1] if len(parts) > 1 else parts[0]\n    mode = parts[2] if len(parts) > 2 else \"rw\"\n    return {\"source\": source, \"target\": target, \"mode\": mode}\n\nprint(parse_volume_mount(\"/var/log/nginx:/var/log/nginx:ro\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'source': '/var/log/nginx', 'target': '/var/log/nginx', 'mode': 'ro'}"
      }
    ]
  },
  {
    "id": 39,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Container Image Registry URL Resolver",
    "statement": "Differentiate official Docker Hub library images, user repository images, and third-party registry images (e.g. ghcr.io, quay.io).",
    "hint": "Check for domain separator '/' and dots in host name to determine full registry host.",
    "starter_code": "def resolve_image_registry(image_name):\n    parts = image_name.split(\"/\")\n    if len(parts) == 1:\n        return \"docker.io/library\", parts[0]\n    elif \".\" in parts[0] or \":\" in parts[0]:\n        return parts[0], \"/\".join(parts[1:])\n    return \"docker.io\", image_name\n\nprint(resolve_image_registry(\"redis:alpine\"))\nprint(resolve_image_registry(\"ghcr.io/myorg/api:v1\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "('docker.io/library', 'redis:alpine')\n('ghcr.io', 'myorg/api:v1')"
      }
    ]
  },
  {
    "id": 40,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Hard",
    "title": "Dockerfile Layer Cache Optimization Advisor",
    "statement": "Flag inefficient Dockerfile patterns: e.g., 'COPY . .' appearing before package dependency install ('npm install' or 'pip install').",
    "hint": "Find line index of 'COPY . .' and verify it comes AFTER dependency file copy and package installation.",
    "starter_code": "def audit_layer_caching(df_lines):\n    copy_all_idx = -1\n    install_idx = -1\n    for i, line in enumerate(df_lines):\n        line = line.strip()\n        if \"COPY . .\" in line:\n            copy_all_idx = i\n        if any(cmd in line for cmd in [\"npm install\", \"pip install\", \"yarn install\"]):\n            install_idx = i\n    if copy_all_idx != -1 and install_idx != -1 and copy_all_idx < install_idx:\n        return \"INEFFICIENT: Copying all files before package install invalidates cache\"\n    return \"OPTIMAL\"\n\nbad_df = [\"FROM node:20\", \"COPY . .\", \"RUN npm install\", \"CMD [\\\"npm\\\", \\\"start\\\"]\"]\ngood_df = [\"FROM node:20\", \"COPY package*.json ./\", \"RUN npm install\", \"COPY . .\", \"CMD [\\\"npm\\\", \\\"start\\\"]\"]\nprint(audit_layer_caching(bad_df))\nprint(audit_layer_caching(good_df))",
    "test_cases": [
      {
        "input": "",
        "expected": "INEFFICIENT: Copying all files before package install invalidates cache\nOPTIMAL"
      }
    ]
  },
  {
    "id": 41,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Docker Restart Policy Validator",
    "statement": "Validate container restart policies: 'no', 'always', 'on-failure', 'unless-stopped'.",
    "hint": "Check if restart string is in the standard allowable list or starts with 'on-failure:'.",
    "starter_code": "def is_valid_restart_policy(policy):\n    allowed = {\"no\", \"always\", \"on-failure\", \"unless-stopped\"}\n    return policy in allowed or policy.startswith(\"on-failure:\")\n\nprint(is_valid_restart_policy(\"unless-stopped\"))\nprint(is_valid_restart_policy(\"restart-always\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 42,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Docker Container Exit Code Explainer",
    "statement": "Map standard Linux/Docker container exit codes (0, 137, 139, 143) to human-readable explanations (OOMKilled, SIGTERM, etc.).",
    "hint": "Map 0->Success, 137->SIGKILL (OOMKilled), 143->SIGTERM (Graceful shutdown), 1->General application error.",
    "starter_code": "def explain_exit_code(code):\n    explanations = {\n        0: \"SUCCESS: Normal exit without errors\",\n        1: \"ERROR: General application runtime error\",\n        137: \"FATAL: Container killed by SIGKILL (commonly Out Of Memory / OOMKilled)\",\n        139: \"FATAL: Segmentation fault (SIGSEGV)\",\n        143: \"INFO: Container gracefully terminated by SIGTERM\"\n    }\n    return explanations.get(code, f\"UNKNOWN: Non-standard exit code {code}\")\n\nprint(explain_exit_code(137))\nprint(explain_exit_code(0))",
    "test_cases": [
      {
        "input": "",
        "expected": "FATAL: Container killed by SIGKILL (commonly Out Of Memory / OOMKilled)\nSUCCESS: Normal exit without errors"
      }
    ]
  },
  {
    "id": 43,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Medium",
    "title": "Docker Compose Environment Variable Interpolator",
    "statement": "Given a string with ${VAR:-default} syntax, interpolate values from an environment dictionary or use fallback defaults.",
    "hint": "Use regex to find ${VAR:-default} and replace with env value or default.",
    "starter_code": "import re\n\ndef interpolate_compose_vars(template_str, env_vars):\n    pattern = r'\\$\\{([A-Za-z0-9_]+)(?::-([^}]+))?\\}'\n    def replacer(match):\n        var_name = match.group(1)\n        fallback = match.group(2) if match.group(2) is not None else \"\"\n        return env_vars.get(var_name, fallback)\n    return re.sub(pattern, replacer, template_str)\n\nenv = {\"DB_PORT\": \"5432\"}\nprint(interpolate_compose_vars(\"postgres://user:pass@db:${DB_PORT:-3306}/mydb\", env))\nprint(interpolate_compose_vars(\"redis://cache:${REDIS_PORT:-6379}\", env))",
    "test_cases": [
      {
        "input": "",
        "expected": "postgres://user:pass@db:5432/mydb\nredis://cache:6379"
      }
    ]
  },
  {
    "id": 44,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Easy",
    "title": "Container CPU Quota to Millicores Calculator",
    "statement": "Convert Docker CPU shares or limits (e.g. 1.5 CPUs) to Kubernetes millicores (1.5 * 1000 = 1500m).",
    "hint": "Multiply float CPU count by 1000 and return formatted integer string with 'm' suffix.",
    "starter_code": "def cpu_to_millicores(cpu_count):\n    m = int(float(cpu_count) * 1000)\n    return f\"{m}m\"\n\nprint(cpu_to_millicores(0.5))\nprint(cpu_to_millicores(2.25))",
    "test_cases": [
      {
        "input": "",
        "expected": "500m\n2250m"
      }
    ]
  },
  {
    "id": 45,
    "category": "docker_containers",
    "category_name": "Docker Containerization",
    "difficulty": "Hard",
    "title": "Docker Daemon Log Truncator",
    "statement": "Given an array of raw daemon log lines with ANSI escape sequences, strip escape codes and filter for ERROR levels.",
    "hint": "Strip regex '\\x1b\\[[0-9;]*m' and return lines containing 'ERROR' or 'FATAL'.",
    "starter_code": "import re\n\ndef clean_daemon_errors(log_lines):\n    ansi_regex = re.compile(r'\\x1b\\[[0-9;]*m')\n    cleaned_errors = []\n    for line in log_lines:\n        clean = ansi_regex.sub('', line).strip()\n        if any(lvl in clean.upper() for lvl in [\"ERROR\", \"FATAL\", \"PANIC\"]):\n            cleaned_errors.append(clean)\n    return cleaned_errors\n\nraw = [\n    \"\\x1b[32m[INFO]\\x1b[0m Container started\",\n    \"\\x1b[31m[ERROR]\\x1b[0m Failed to bind port 80: address in use\"\n]\nprint(clean_daemon_errors(raw))",
    "test_cases": [
      {
        "input": "",
        "expected": "['[ERROR] Failed to bind port 80: address in use']"
      }
    ]
  },
  {
    "id": 46,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "Pod RollingUpdate MaxSurge Calculator",
    "statement": "Given replicas count and maxSurge percentage (e.g. 25%), calculate the maximum allowed pods running during deployment.",
    "hint": "Max pods = replicas + ceil(replicas * (maxSurge / 100)). Use math.ceil.",
    "starter_code": "import math\n\ndef calculate_max_pods(replicas, max_surge_pct=25):\n    surge_count = math.ceil(replicas * (max_surge_pct / 100.0))\n    return replicas + surge_count\n\nprint(calculate_max_pods(4, 25))\nprint(calculate_max_pods(10, 20))",
    "test_cases": [
      {
        "input": "",
        "expected": "5\n12"
      }
    ]
  },
  {
    "id": 47,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "K8s Resource Memory Suffix Standardizer",
    "statement": "Convert K8s memory limit formats ('Mi', 'Gi', 'Ki') into MiB megabytes integer.",
    "hint": "Map 'Ki' -> val/1024, 'Mi' -> val, 'Gi' -> val*1024.",
    "starter_code": "def parse_k8s_memory_mib(mem_str):\n    mem_str = mem_str.strip()\n    if mem_str.endswith(\"Gi\"):\n        return int(mem_str[:-2]) * 1024\n    elif mem_str.endswith(\"Mi\"):\n        return int(mem_str[:-2])\n    elif mem_str.endswith(\"Ki\"):\n        return int(mem_str[:-2]) // 1024\n    return int(mem_str) // (1024 * 1024)\n\nprint(parse_k8s_memory_mib(\"2Gi\"))\nprint(parse_k8s_memory_mib(\"512Mi\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "2048\n512"
      }
    ]
  },
  {
    "id": 48,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "HPA Target Replica Count Estimator",
    "statement": "Calculate desired replicas for HorizontalPodAutoscaler: desired = ceil(currentReplicas * (currentMetric / targetMetric)).",
    "hint": "Use standard K8s HPA algorithm formula with math.ceil.",
    "starter_code": "import math\n\ndef calculate_hpa_replicas(current_replicas, current_metric, target_metric, min_replicas=1, max_replicas=10):\n    ratio = current_metric / float(target_metric)\n    desired = math.ceil(current_replicas * ratio)\n    return max(min_replicas, min(max_replicas, desired))\n\nprint(calculate_hpa_replicas(2, 85.0, 50.0))\nprint(calculate_hpa_replicas(5, 30.0, 60.0))",
    "test_cases": [
      {
        "input": "",
        "expected": "4\n3"
      }
    ]
  },
  {
    "id": 49,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "K8s Service Selector Label Matcher",
    "statement": "Verify whether a Pod's labels satisfy all key-value selector requirements defined in a K8s Service spec.",
    "hint": "Check that every key in service_selector exists in pod_labels with an identical value.",
    "starter_code": "def does_service_match_pod(service_selector, pod_labels):\n    for k, v in service_selector.items():\n        if pod_labels.get(k) != v:\n            return False\n    return True\n\nselector = {\"app\": \"order-service\", \"tier\": \"backend\"}\npod1 = {\"app\": \"order-service\", \"tier\": \"backend\", \"env\": \"prod\"}\npod2 = {\"app\": \"order-service\", \"tier\": \"frontend\"}\nprint(does_service_match_pod(selector, pod1))\nprint(does_service_match_pod(selector, pod2))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 50,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "K8s LivenessProbe HTTP Spec Builder",
    "statement": "Generate a dictionary structure representing an HTTP liveness probe with path, port, initialDelaySeconds, and periodSeconds.",
    "hint": "Return structured nested dictionary following official Kubernetes PodSpec v1 schema.",
    "starter_code": "def create_liveness_probe(path=\"/healthz\", port=8080, initial_delay=15, period=10):\n    return {\n        \"httpGet\": {\"path\": path, \"port\": port},\n        \"initialDelaySeconds\": initial_delay,\n        \"periodSeconds\": period\n    }\n\nprobe = create_liveness_probe(\"/live\", 9000, 20, 5)\nprint(probe[\"httpGet\"][\"path\"])\nprint(probe[\"periodSeconds\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "/live\n5"
      }
    ]
  },
  {
    "id": 51,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Hard",
    "title": "K8s Pod OOMRisk Resource Ratio Evaluator",
    "statement": "Audit resource requests vs limits: if limit is > 4x the request or limit is missing, flag as 'HIGH_OOM_BURST_RISK'.",
    "hint": "Compare float values of memory limits and requests. Missing limits or excessive divergence is flagged.",
    "starter_code": "def evaluate_oom_burst_risk(request_mib, limit_mib):\n    if limit_mib is None:\n        return \"HIGH_OOM_BURST_RISK: No memory limit specified\"\n    ratio = limit_mib / float(request_mib)\n    if ratio > 4.0:\n        return f\"HIGH_OOM_BURST_RISK: Limit is {ratio:.1f}x request (overcommit risk)\"\n    return \"HEALTHY_BOUNDS\"\n\nprint(evaluate_oom_burst_risk(256, 2048))\nprint(evaluate_oom_burst_risk(512, 1024))",
    "test_cases": [
      {
        "input": "",
        "expected": "HIGH_OOM_BURST_RISK: Limit is 8.0x request (overcommit risk)\nHEALTHY_BOUNDS"
      }
    ]
  },
  {
    "id": 52,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "K8s Ingress Path Routing Matcher",
    "statement": "Given a request URL path and Ingress path rules with Prefix matching, determine which backend service should receive the request.",
    "hint": "Sort paths by length descending (longest prefix match) and match start of request path.",
    "starter_code": "def resolve_ingress_backend(request_path, ingress_rules):\n    # ingress_rules = {\"/api/v1/orders\": \"orders-svc\", \"/api/v1\": \"gateway-svc\", \"/\": \"frontend-svc\"}\n    sorted_paths = sorted(ingress_rules.keys(), key=len, reverse=True)\n    for p in sorted_paths:\n        if request_path.startswith(p):\n            return ingress_rules[p]\n    return \"default-404-backend\"\n\nrules = {\"/api/v1/orders\": \"orders-svc\", \"/api\": \"api-gateway\", \"/\": \"web-frontend\"}\nprint(resolve_ingress_backend(\"/api/v1/orders/create\", rules))\nprint(resolve_ingress_backend(\"/api/users\", rules))\nprint(resolve_ingress_backend(\"/about\", rules))",
    "test_cases": [
      {
        "input": "",
        "expected": "orders-svc\napi-gateway\nweb-frontend"
      }
    ]
  },
  {
    "id": 53,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "K8s ConfigMap Key-Value Extractor",
    "statement": "Parse raw YAML ConfigMap data block and return a cleaned Python dictionary of keys and values.",
    "hint": "Iterate over lines in data section, split by ':', strip whitespace and quotes.",
    "starter_code": "def parse_configmap_data(yaml_lines):\n    data = {}\n    in_data = False\n    for line in yaml_lines:\n        if line.strip() == \"data:\":\n            in_data = True\n            continue\n        if in_data:\n            if line.startswith(\"  \") and \":\" in line:\n                k, v = line.strip().split(\":\", 1)\n                data[k.strip()] = v.strip().strip('\"'')\n            elif not line.startswith(\"  \"):\n                break\n    return data\n\ncm = [\n    \"apiVersion: v1\",\n    \"kind: ConfigMap\",\n    \"data:\",\n    \"  LOG_LEVEL: info\",\n    \"  MAX_RETRIES: 3\"\n]\nprint(parse_configmap_data(cm))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'LOG_LEVEL': 'info', 'MAX_RETRIES': '3'}"
      }
    ]
  },
  {
    "id": 54,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "K8s Node NodePort Range Validator",
    "statement": "Validate that a requested Kubernetes Service NodePort is within the default standard range 30000 - 32767.",
    "hint": "Check integer range 30000 <= port <= 32767.",
    "starter_code": "def is_valid_nodeport(port):\n    return isinstance(port, int) and (30000 <= port <= 32767)\n\nprint(is_valid_nodeport(30080))\nprint(is_valid_nodeport(8080))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 55,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "K8s Pod Tolerations vs Taint Matcher",
    "statement": "Evaluate whether a pod with a list of tolerations can be scheduled onto a node with a given taint (key, value, effect).",
    "hint": "Check if any toleration matches taint key, value, and effect (or has operator='Exists').",
    "starter_code": "def can_pod_tolerate_taint(tolerations, node_taint):\n    t_key, t_val, t_effect = node_taint[\"key\"], node_taint.get(\"value\"), node_taint[\"effect\"]\n    for tol in tolerations:\n        if tol.get(\"effect\") in (None, t_effect):\n            if tol.get(\"operator\") == \"Exists\" and tol.get(\"key\") in (None, t_key):\n                return True\n            if tol.get(\"key\") == t_key and tol.get(\"value\") == t_val:\n                return True\n    return False\n\ntaint = {\"key\": \"dedicated\", \"value\": \"gpu\", \"effect\": \"NoSchedule\"}\ntoleration_ok = [{\"key\": \"dedicated\", \"value\": \"gpu\", \"effect\": \"NoSchedule\"}]\ntoleration_bad = [{\"key\": \"dedicated\", \"value\": \"cpu\"}]\nprint(can_pod_tolerate_taint(toleration_ok, taint))\nprint(can_pod_tolerate_taint(toleration_bad, taint))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 56,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Hard",
    "title": "K8s PodDisruptionBudget (PDB) Safety Checker",
    "statement": "Given minAvailable and current healthy pods count, determine if taking down 1 pod for maintenance violates the PDB.",
    "hint": "If (current_healthy - 1) < minAvailable, eviction is blocked (return False).",
    "starter_code": "def can_safely_evict_pod(current_healthy, min_available):\n    return (current_healthy - 1) >= min_available\n\nprint(can_safely_evict_pod(current_healthy=3, min_available=2))\nprint(can_safely_evict_pod(current_healthy=2, min_available=2))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 57,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Easy",
    "title": "K8s Container Image Pull Policy Resolver",
    "statement": "Determine default imagePullPolicy: if tag is ':latest' or missing tag -> 'Always', otherwise -> 'IfNotPresent'.",
    "hint": "Inspect image string tag to select appropriate pull policy.",
    "starter_code": "def resolve_image_pull_policy(image_name):\n    if \":\" not in image_name or image_name.endswith(\":latest\"):\n        return \"Always\"\n    return \"IfNotPresent\"\n\nprint(resolve_image_pull_policy(\"nginx:latest\"))\nprint(resolve_image_pull_policy(\"nginx:1.25.4-alpine\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "Always\nIfNotPresent"
      }
    ]
  },
  {
    "id": 58,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "K8s NetworkPolicy Ingress CIDR Matcher",
    "statement": "Evaluate whether a client IP matches an allowed CIDR block in a Kubernetes NetworkPolicy ingress rule.",
    "hint": "Parse client IP and CIDR prefix using binary bitmask comparison.",
    "starter_code": "def ip_matches_cidr(client_ip, cidr_str):\n    ip_parts = list(map(int, client_ip.split(\".\")))\n    net_str, prefix_str = cidr_str.split(\"/\")\n    net_parts = list(map(int, net_str.split(\".\")))\n    prefix = int(prefix_str)\n\n    ip_num = (ip_parts[0]<<24) | (ip_parts[1]<<16) | (ip_parts[2]<<8) | ip_parts[3]\n    net_num = (net_parts[0]<<24) | (net_parts[1]<<16) | (net_parts[2]<<8) | net_parts[3]\n    mask = ((1 << 32) - 1) ^ ((1 << (32 - prefix)) - 1)\n    return (ip_num & mask) == (net_num & mask)\n\nprint(ip_matches_cidr(\"192.168.1.50\", \"192.168.1.0/24\"))\nprint(ip_matches_cidr(\"10.0.0.1\", \"192.168.1.0/24\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 59,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Medium",
    "title": "K8s Secret Base64 Encoder / Decoder",
    "statement": "Encode plaintext strings to base64 for K8s Secret data, and decode base64 Secret data back to plaintext UTF-8.",
    "hint": "Use base64.b64encode and base64.b64decode.",
    "starter_code": "import base64\n\ndef encode_k8s_secret(plain_text):\n    return base64.b64encode(plain_text.encode('utf-8')).decode('utf-8')\n\ndef decode_k8s_secret(b64_text):\n    return base64.b64decode(b64_text.encode('utf-8')).decode('utf-8')\n\nencoded = encode_k8s_secret(\"SuperSecretP@ssword\")\nprint(encoded)\nprint(decode_k8s_secret(encoded))",
    "test_cases": [
      {
        "input": "",
        "expected": "U3VwZXJTZWNyZXRQQHNzd29yZA==\nSuperSecretP@ssword"
      }
    ]
  },
  {
    "id": 60,
    "category": "kubernetes_k8s",
    "category_name": "Kubernetes (K8s) Orchestration",
    "difficulty": "Hard",
    "title": "K8s InitContainer Dependency Execution Chain",
    "statement": "Simulate initContainers execution: run sequentially. If any initContainer fails (exit!=0), abort before app container starts.",
    "hint": "Loop through init containers; stop on first failure; return status.",
    "starter_code": "def simulate_pod_startup(init_containers, app_container):\n    for init in init_containers:\n        if init.get(\"exit_code\") != 0:\n            return f\"POD_INIT_FAILED: {init['name']} exited with code {init.get('exit_code')}\"\n    return f\"POD_RUNNING: {app_container['name']} successfully started\"\n\ninits_ok = [{\"name\": \"wait-for-db\", \"exit_code\": 0}, {\"name\": \"run-migrations\", \"exit_code\": 0}]\ninits_fail = [{\"name\": \"wait-for-db\", \"exit_code\": 1}]\napp = {\"name\": \"web-api\"}\n\nprint(simulate_pod_startup(inits_ok, app))\nprint(simulate_pod_startup(inits_fail, app))",
    "test_cases": [
      {
        "input": "",
        "expected": "POD_RUNNING: web-api successfully started\nPOD_INIT_FAILED: wait-for-db exited with code 1"
      }
    ]
  },
  {
    "id": 61,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "Terraform Variable Type Formatter",
    "statement": "Generate standard HCL variable block with type, description, and default value.",
    "hint": "Format standard HCL variable block string.",
    "starter_code": "def generate_tf_variable(name, var_type=\"string\", default=\"prod\", desc=\"Environment name\"):\n    return f\"\"\"variable \"{name}\" {{\n  type        = {var_type}\n  description = \"{desc}\"\n  default     = \"{default}\"\n}}\"\"\"\n\nprint(generate_tf_variable(\"env\", \"string\", \"staging\", \"Target deployment environment\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "variable \"env\" {\n  type        = string\n  description = \"Target deployment environment\"\n  default     = \"staging\"\n}"
      }
    ]
  },
  {
    "id": 62,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "VPC Subnet CIDR Block Calculator",
    "statement": "Given a parent VPC CIDR (e.g. '10.0.0.0/16'), generate 2 consecutive /24 public subnets: '10.0.1.0/24' and '10.0.2.0/24'.",
    "hint": "Increment third octet for consecutive /24 subnets.",
    "starter_code": "def generate_consecutive_subnets(base_network=\"10.0\", count=2):\n    return [f\"{base_network}.{i}.0/24\" for i in range(1, count + 1)]\n\nprint(generate_consecutive_subnets(\"10.0\", 3))",
    "test_cases": [
      {
        "input": "",
        "expected": "['10.0.1.0/24', '10.0.2.0/24', '10.0.3.0/24']"
      }
    ]
  },
  {
    "id": 63,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "Security Group SSH Open to World Auditor",
    "statement": "Security audit: return True if a Security Group ingress rule opens port 22 to '0.0.0.0/0'.",
    "hint": "Check from_port <= 22 <= to_port and '0.0.0.0/0' in cidr_blocks.",
    "starter_code": "def is_ssh_open_to_world(sg_rules):\n    for r in sg_rules:\n        if r.get(\"from_port\", 0) <= 22 <= r.get(\"to_port\", 0):\n            if \"0.0.0.0/0\" in r.get(\"cidr_blocks\", []):\n                return True\n    return False\n\nopen_rules = [{\"from_port\": 22, \"to_port\": 22, \"cidr_blocks\": [\"0.0.0.0/0\"]}]\nclosed_rules = [{\"from_port\": 22, \"to_port\": 22, \"cidr_blocks\": [\"10.0.0.0/16\"]}]\nprint(is_ssh_open_to_world(open_rules))\nprint(is_ssh_open_to_world(closed_rules))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 64,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "Terraform Resource Address Parser",
    "statement": "Parse standard Terraform resource addresses like 'module.vpc.aws_subnet.public[0]' into module, type, name, and index.",
    "hint": "Extract module path, resource type (aws_subnet), resource name (public), and index (0).",
    "starter_code": "import re\n\ndef parse_tf_address(address):\n    match = re.search(r'(?:module\\.([a-zA-Z0-9_-]+)\\.)?([a-zA-Z0-9_]+)\\.([a-zA-Z0-9_]+)(?:\\[(\\d+)\\])?', address)\n    if match:\n        return {\n            \"module\": match.group(1) or \"root\",\n            \"type\": match.group(2),\n            \"name\": match.group(3),\n            \"index\": int(match.group(4)) if match.group(4) else None\n        }\n    return {}\n\nprint(parse_tf_address(\"module.vpc.aws_subnet.public[0]\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'module': 'vpc', 'type': 'aws_subnet', 'name': 'public', 'index': 0}"
      }
    ]
  },
  {
    "id": 65,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "Terraform State Backend S3 & DynamoDB Formatter",
    "statement": "Generate standard backend 's3' HCL configuration with bucket name, key, region, and dynamodb_table lock.",
    "hint": "Construct HCL terraform backend block.",
    "starter_code": "def format_s3_backend(bucket, key, region=\"ap-south-1\", lock_table=\"terraform-locks\"):\n    return f\"\"\"terraform {{\n  backend \"s3\" {{\n    bucket         = \"{bucket}\"\n    key            = \"{key}\"\n    region         = \"{region}\"\n    dynamodb_table = \"{lock_table}\"\n    encrypt        = true\n  }}\n}}\"\"\"\n\nprint(format_s3_backend(\"prod-tf-state\", \"prod/network/terraform.tfstate\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "terraform {\n  backend \"s3\" {\n    bucket         = \"prod-tf-state\"\n    key            = \"prod/network/terraform.tfstate\"\n    region         = \"ap-south-1\"\n    dynamodb_table = \"terraform-locks\"\n    encrypt        = true\n  }\n}"
      }
    ]
  },
  {
    "id": 66,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Hard",
    "title": "Terraform Resource Drift Risk Evaluator",
    "statement": "Compare state resource attributes with cloud target attributes and identify drifted keys.",
    "hint": "Find keys in state where value differs from remote live value.",
    "starter_code": "def detect_tf_drift(state_attrs, live_attrs):\n    drift = {}\n    for k, state_val in state_attrs.items():\n        if k in live_attrs and live_attrs[k] != state_val:\n            drift[k] = {\"state\": state_val, \"live\": live_attrs[k]}\n    return drift\n\nstate = {\"instance_type\": \"t3.medium\", \"monitoring\": False}\nlive = {\"instance_type\": \"t3.large\", \"monitoring\": False}\nprint(detect_tf_drift(state, live))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'instance_type': {'state': 't3.medium', 'live': 't3.large'}}"
      }
    ]
  },
  {
    "id": 67,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "Terraform Standard Resource Tag Merger",
    "statement": "Merge common organizational tags (Owner, Environment, ManagedBy) with resource-specific tags without overwriting.",
    "hint": "Combine common tags with resource tags; resource tags take precedence on conflict.",
    "starter_code": "def merge_tf_tags(common_tags, resource_tags):\n    merged = common_tags.copy()\n    merged.update(resource_tags)\n    return merged\n\ncommon = {\"ManagedBy\": \"Terraform\", \"Owner\": \"DevOpsTeam\"}\nres = {\"Service\": \"OrderAPI\", \"Environment\": \"Production\"}\nprint(sorted(merge_tf_tags(common, res).keys()))",
    "test_cases": [
      {
        "input": "",
        "expected": "['Environment', 'ManagedBy', 'Owner', 'Service']"
      }
    ]
  },
  {
    "id": 68,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "AWS S3 Server-Side Encryption Configuration Validator",
    "statement": "Verify whether an S3 bucket configuration enforces 'aws:kms' or 'AES256' server-side encryption.",
    "hint": "Check rule for apply_server_side_encryption_by_default.sse_algorithm in ('AES256', 'aws:kms').",
    "starter_code": "def has_valid_s3_encryption(bucket_spec):\n    try:\n        rules = bucket_spec[\"server_side_encryption_configuration\"][\"rule\"]\n        algo = rules[\"apply_server_side_encryption_by_default\"][\"sse_algorithm\"]\n        return algo in (\"AES256\", \"aws:kms\")\n    except KeyError:\n        return False\n\nvalid = {\"server_side_encryption_configuration\": {\"rule\": {\"apply_server_side_encryption_by_default\": {\"sse_algorithm\": \"AES256\"}}}}\ninvalid = {}\nprint(has_valid_s3_encryption(valid))\nprint(has_valid_s3_encryption(invalid))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 69,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "Terraform Output Value Exporter",
    "statement": "Format a Terraform output block with description and value expression.",
    "hint": "Format: output \"name\" { value = ... description = ... }.",
    "starter_code": "def format_tf_output(name, value_expr, desc):\n    return f\"\"\"output \"{name}\" {{\n  value       = {value_expr}\n  description = \"{desc}\"\n}}\"\"\"\n\nprint(format_tf_output(\"vpc_id\", \"aws_vpc.main.id\", \"ID of the VPC\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "output \"vpc_id\" {\n  value       = aws_vpc.main.id\n  description = \"ID of the VPC\"\n}"
      }
    ]
  },
  {
    "id": 70,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "AWS Multi-AZ Availability Zone Distributor",
    "statement": "Given a region (e.g. 'ap-south-1') and count 3, generate availability zone names: 'ap-south-1a', 'ap-south-1b', 'ap-south-1c'.",
    "hint": "Use chr(ord('a') + i) to generate suffix letters.",
    "starter_code": "def generate_az_list(region_code, count=3):\n    return [f\"{region_code}{chr(ord('a') + i)}\" for i in range(count)]\n\nprint(generate_az_list(\"ap-south-1\", 3))\nprint(generate_az_list(\"us-east-1\", 2))",
    "test_cases": [
      {
        "input": "",
        "expected": "['ap-south-1a', 'ap-south-1b', 'ap-south-1c']\n['us-east-1a', 'us-east-1b']"
      }
    ]
  },
  {
    "id": 71,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Hard",
    "title": "Terraform Plan Destroy Action Auditor",
    "statement": "Scan a Terraform plan change summary and return True if any resource has action 'delete' or 'destroy'.",
    "hint": "Inspect resource_changes list and check if 'delete' in change['actions'].",
    "starter_code": "def has_destructive_changes(plan_json):\n    for change in plan_json.get(\"resource_changes\", []):\n        actions = change.get(\"change\", {}).get(\"actions\", [])\n        if \"delete\" in actions:\n            return True\n    return False\n\nsafe_plan = {\"resource_changes\": [{\"change\": {\"actions\": [\"create\"]}}]}\ndestruct_plan = {\"resource_changes\": [{\"change\": {\"actions\": [\"delete\"]}}]}\nprint(has_destructive_changes(safe_plan))\nprint(has_destructive_changes(destruct_plan))",
    "test_cases": [
      {
        "input": "",
        "expected": "False\nTrue"
      }
    ]
  },
  {
    "id": 72,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Easy",
    "title": "AWS RDS Multi-AZ Production Flag Checker",
    "statement": "Validate that an RDS instance config sets multi_az=True and backup_retention_period >= 7 for production environments.",
    "hint": "Check env == 'prod' implies multi_az is True and backup_retention_period >= 7.",
    "starter_code": "def is_rds_prod_ready(rds_spec, env=\"prod\"):\n    if env == \"prod\":\n        return rds_spec.get(\"multi_az\") is True and rds_spec.get(\"backup_retention_period\", 0) >= 7\n    return True\n\nprint(is_rds_prod_ready({\"multi_az\": True, \"backup_retention_period\": 7}, \"prod\"))\nprint(is_rds_prod_ready({\"multi_az\": False, \"backup_retention_period\": 1}, \"prod\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 73,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "Terraform Local Name Formatter",
    "statement": "Construct a standard resource naming convention string: '{org}-{project}-{env}-{resource_type}'.",
    "hint": "Format lowercase hyphen-separated name string.",
    "starter_code": "def build_resource_name(org, project, env, res_type):\n    parts = [org, project, env, res_type]\n    return \"-\".join(p.strip().lower() for p in parts)\n\nprint(build_resource_name(\"MyOrg\", \"Payments\", \"Prod\", \"VPC\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "myorg-payments-prod-vpc"
      }
    ]
  },
  {
    "id": 74,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Medium",
    "title": "Terraform Dynamic Block Flattener",
    "statement": "Given a list of port numbers (80, 443), generate ingress dynamic block entries for an AWS security group.",
    "hint": "Iterate over ports and create ingress dictionary specs.",
    "starter_code": "def generate_sg_ingress_blocks(ports, cidr=\"0.0.0.0/0\"):\n    return [\n        {\"from_port\": p, \"to_port\": p, \"protocol\": \"tcp\", \"cidr_blocks\": [cidr]}\n        for p in sorted(ports)\n    ]\n\nprint(generate_sg_ingress_blocks([443, 80]))",
    "test_cases": [
      {
        "input": "",
        "expected": "[{'from_port': 80, 'to_port': 80, 'protocol': 'tcp', 'cidr_blocks': ['0.0.0.0/0']}, {'from_port': 443, 'to_port': 443, 'protocol': 'tcp', 'cidr_blocks': ['0.0.0.0/0']}]"
      }
    ]
  },
  {
    "id": 75,
    "category": "terraform_iac",
    "category_name": "Infrastructure as Code",
    "difficulty": "Hard",
    "title": "Terraform Module Git Ref Verifier",
    "statement": "Audit module source strings: enforce that third-party Git sources use a pinned tag/ref (e.g. ?ref=v1.2.0) and not main.",
    "hint": "Check that source contains '?ref=v' or commit hash, and not '?ref=main' or unversioned.",
    "starter_code": "def is_module_pinned(source_str):\n    if not source_str.startswith(\"git::\") and \"github.com\" not in source_str:\n        return True # local path\n    if \"?ref=\" in source_str:\n        ref = source_str.split(\"?ref=\")[1]\n        return ref not in (\"main\", \"master\", \"latest\", \"dev\")\n    return False\n\nprint(is_module_pinned(\"git::https://github.com/terraform-aws-modules/terraform-aws-vpc.git?ref=v5.1.0\"))\nprint(is_module_pinned(\"git::https://github.com/terraform-aws-modules/terraform-aws-vpc.git?ref=main\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 76,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Easy",
    "title": "GitHub Actions Workflow Syntax Trigger Validator",
    "statement": "Validate that a GitHub Actions YAML has an 'on' trigger and at least one job with steps.",
    "hint": "Check top-level keys 'on' (or True if parsed as boolean) and 'jobs' with valid non-empty steps.",
    "starter_code": "def is_valid_gha_workflow(workflow_dict):\n    has_trigger = \"on\" in workflow_dict or True in workflow_dict\n    has_jobs = bool(workflow_dict.get(\"jobs\"))\n    return has_trigger and has_jobs\n\nwf = {\"on\": [\"push\"], \"jobs\": {\"build\": {\"steps\": [{\"uses\": \"actions/checkout@v4\"}]}}}\nprint(is_valid_gha_workflow(wf))",
    "test_cases": [
      {
        "input": "",
        "expected": "True"
      }
    ]
  },
  {
    "id": 77,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Medium",
    "title": "Build Matrix Combinations Generator",
    "statement": "Given python-version: [3.11, 3.12] and os: [ubuntu-latest, windows-latest], generate all 4 matrix execution tuples.",
    "hint": "Use itertools.product to compute cartesian product of matrix lists.",
    "starter_code": "import itertools\n\ndef generate_build_matrix(versions, os_list):\n    return list(itertools.product(versions, os_list))\n\nprint(generate_build_matrix([\"3.11\", \"3.12\"], [\"ubuntu-latest\", \"windows-latest\"]))",
    "test_cases": [
      {
        "input": "",
        "expected": "[('3.11', 'ubuntu-latest'), ('3.11', 'windows-latest'), ('3.12', 'ubuntu-latest'), ('3.12', 'windows-latest')]"
      }
    ]
  },
  {
    "id": 78,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Easy",
    "title": "Pipeline Secret Masker",
    "statement": "Sanitize console log outputs: replace any occurrences of sensitive secret tokens with '***'.",
    "hint": "Iterate over secrets list and replace occurrences in log line with '***'.",
    "starter_code": "def mask_pipeline_secrets(log_line, secrets_list):\n    for sec in secrets_list:\n        if sec:\n            log_line = log_line.replace(sec, \"***\")\n    return log_line\n\nsecrets = [\"ghp_9876543210SecretToken\", \"MyDbPassword123\"]\nlog = \"Connecting with token ghp_9876543210SecretToken and pass MyDbPassword123\"\nprint(mask_pipeline_secrets(log, secrets))",
    "test_cases": [
      {
        "input": "",
        "expected": "Connecting with token *** and pass ***"
      }
    ]
  },
  {
    "id": 79,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Medium",
    "title": "Git Commit SHA Shortener & Formatter",
    "statement": "Convert a 40-character full git commit SHA into a standard 7-character short commit hash.",
    "hint": "Check length >= 7 and slice sha[:7].",
    "starter_code": "def get_short_commit_sha(full_sha):\n    clean = full_sha.strip().lower()\n    return clean[:7] if len(clean) >= 7 else clean\n\nprint(get_short_commit_sha(\"c3ab8ff13720e8ad9047dd39466b3c8974e592c2\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "c3ab8ff"
      }
    ]
  },
  {
    "id": 80,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Easy",
    "title": "GitHub Release Asset Naming Formatter",
    "statement": "Format asset name as '{project}-{version}-{os}-{arch}.tar.gz' (e.g. 'cli-v2.0.1-linux-amd64.tar.gz').",
    "hint": "Format string with hyphen separators.",
    "starter_code": "def format_release_asset(project, version, os_name, arch):\n    return f\"{project}-{version}-{os_name}-{arch}.tar.gz\"\n\nprint(format_release_asset(\"cloud-agent\", \"v1.4.0\", \"linux\", \"amd64\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "cloud-agent-v1.4.0-linux-amd64.tar.gz"
      }
    ]
  },
  {
    "id": 81,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Medium",
    "title": "Git Branch Protection Rule Validator",
    "statement": "Check if branch protection enforces: required_approving_review_count >= 1, and dismiss_stale_reviews=True.",
    "hint": "Validate nested policy dictionary.",
    "starter_code": "def is_branch_protected(rule):\n    try:\n        reviews = rule[\"required_pull_request_reviews\"]\n        count = reviews.get(\"required_approving_review_count\", 0)\n        dismiss = reviews.get(\"dismiss_stale_reviews\", False)\n        return count >= 1 and dismiss is True\n    except KeyError:\n        return False\n\nrule_safe = {\"required_pull_request_reviews\": {\"required_approving_review_count\": 2, \"dismiss_stale_reviews\": True}}\nrule_unsafe = {\"required_pull_request_reviews\": {\"required_approving_review_count\": 0}}\nprint(is_branch_protected(rule_safe))\nprint(is_branch_protected(rule_unsafe))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 82,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Hard",
    "title": "Pipeline Stage Duration SLA Calculator",
    "statement": "Given start and end timestamps for pipeline jobs (Lint, Test, Build, Deploy), check if total duration <= 15 minutes (900s).",
    "hint": "Calculate total duration and check SLA threshold.",
    "starter_code": "def evaluate_pipeline_sla(stages_timing, max_seconds=900):\n    total_sec = sum(stage[\"duration_sec\"] for stage in stages_timing)\n    return {\n        \"total_seconds\": total_sec,\n        \"meets_sla\": total_sec <= max_seconds,\n        \"slowest_stage\": max(stages_timing, key=lambda x: x[\"duration_sec\"])[\"name\"]\n    }\n\nstages = [\n    {\"name\": \"Lint\", \"duration_sec\": 45},\n    {\"name\": \"UnitTests\", \"duration_sec\": 180},\n    {\"name\": \"DockerBuild\", \"duration_sec\": 320},\n    {\"name\": \"DeployStaging\", \"duration_sec\": 95}\n]\nres = evaluate_pipeline_sla(stages, 900)\nprint(res[\"meets_sla\"])\nprint(res[\"slowest_stage\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nDockerBuild"
      }
    ]
  },
  {
    "id": 83,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Easy",
    "title": "GHA Cache Key Checksum Generator",
    "statement": "Construct a cache key format: 'deps-{runner.os}-{hashFiles(\"package-lock.json\")}'-like string.",
    "hint": "Format string with runner os and lockfile hash snippet.",
    "starter_code": "def generate_cache_key(os_name, lock_hash):\n    return f\"deps-{os_name.lower()}-{lock_hash[:12]}\"\n\nprint(generate_cache_key(\"Linux\", \"a1b2c3d4e5f67890123456\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "deps-linux-a1b2c3d4e5f6"
      }
    ]
  },
  {
    "id": 84,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Medium",
    "title": "Git Conventional Commit Message Validator",
    "statement": "Validate that a commit message follows conventional commits: 'type(scope)?: description' (e.g. 'feat(auth): add jwt login').",
    "hint": "Use regex to match types: feat, fix, docs, style, refactor, test, chore.",
    "starter_code": "import re\n\ndef is_conventional_commit(msg):\n    pattern = r'^(feat|fix|docs|style|refactor|test|chore|ci)(?:\\([a-zA-Z0-9_-]+\\))?!?: .+$'\n    return bool(re.match(pattern, msg.strip()))\n\nprint(is_conventional_commit(\"feat(auth): implement oauth2 google login\"))\nprint(is_conventional_commit(\"fixed some bugs\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 85,
    "category": "cicd_gitops",
    "category_name": "CI/CD & GitOps Automation",
    "difficulty": "Hard",
    "title": "GitOps ArgoCD Application Sync Status Evaluator",
    "statement": "Given health status ('Healthy', 'Progressing', 'Degraded') and sync status ('Synced', 'OutOfSync'), return operational action.",
    "hint": "Map state matrix: Synced+Healthy -> NOOP, OutOfSync -> TRIGGER_SYNC, Degraded -> ROLLBACK_ALERT.",
    "starter_code": "def evaluate_argocd_state(health_status, sync_status):\n    if sync_status == \"OutOfSync\":\n        return \"TRIGGER_SYNC: Git repository manifests differ from live cluster\"\n    if health_status == \"Degraded\":\n        return \"ROLLBACK_ALERT: Pods or deployments in degraded state\"\n    if sync_status == \"Synced\" and health_status == \"Healthy\":\n        return \"STEADY_STATE: Cluster in perfect desired sync\"\n    return \"MONITOR\"\n\nprint(evaluate_argocd_state(\"Healthy\", \"Synced\"))\nprint(evaluate_argocd_state(\"Degraded\", \"Synced\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "STEADY_STATE: Cluster in perfect desired sync\nROLLBACK_ALERT: Pods or deployments in degraded state"
      }
    ]
  },
  {
    "id": 86,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "SRE 99.9% Uptime Monthly Downtime Budget Calculator",
    "statement": "Calculate allowed downtime in minutes for 99.9% availability in a 30-day month (30 * 24 * 60 * 0.001 = 43.2 minutes).",
    "hint": "Formula: days * 1440 * (1.0 - (sla_percentage / 100.0)).",
    "starter_code": "def calculate_downtime_budget(sla_pct=99.9, days=30):\n    total_minutes = days * 24 * 60\n    allowed_downtime = total_minutes * (1.0 - (sla_pct / 100.0))\n    return round(allowed_downtime, 2)\n\nprint(calculate_downtime_budget(99.9, 30))\nprint(calculate_downtime_budget(99.99, 30))",
    "test_cases": [
      {
        "input": "",
        "expected": "43.2\n4.32"
      }
    ]
  },
  {
    "id": 87,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "HTTP Error Rate Percentage Calculator",
    "statement": "Given total requests and 5xx error requests, calculate error rate percentage: (errors / total) * 100.",
    "hint": "Handle division by zero (return 0.0) and round to 2 decimals.",
    "starter_code": "def calculate_error_rate(total_requests, error_requests):\n    if total_requests == 0:\n        return 0.0\n    return round((error_requests / float(total_requests)) * 100.0, 2)\n\nprint(calculate_error_rate(50000, 250))\nprint(calculate_error_rate(1000, 5))",
    "test_cases": [
      {
        "input": "",
        "expected": "0.5\n0.5"
      }
    ]
  },
  {
    "id": 88,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "P95 Latency Percentile Estimator",
    "statement": "Given a list of request latencies in milliseconds, compute the P95 (95th percentile) latency.",
    "hint": "Sort latencies, calculate index = ceil(0.95 * len(latencies)) - 1, and return that latency.",
    "starter_code": "import math\n\ndef calculate_p95_latency(latencies):\n    if not latencies:\n        return 0\n    sorted_l = sorted(latencies)\n    idx = math.ceil(0.95 * len(sorted_l)) - 1\n    return sorted_l[idx]\n\ndata = [10, 12, 15, 18, 20, 22, 25, 28, 30, 35, 40, 50, 60, 80, 100, 120, 150, 200, 350, 950]\nprint(calculate_p95_latency(data))",
    "test_cases": [
      {
        "input": "",
        "expected": "350"
      }
    ]
  },
  {
    "id": 89,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "Nginx Upstream Round-Robin Load Balancer",
    "statement": "Implement a simple stateful Round-Robin server dispatcher that distributes sequential requests among backend IP targets.",
    "hint": "Use an incrementing index modulo number of servers.",
    "starter_code": "def get_next_upstream(servers, request_index):\n    return servers[request_index % len(servers)]\n\nbackends = [\"10.0.1.10:8080\", \"10.0.1.11:8080\", \"10.0.1.12:8080\"]\nprint([get_next_upstream(backends, i) for i in range(4)])",
    "test_cases": [
      {
        "input": "",
        "expected": "['10.0.1.10:8080', '10.0.1.11:8080', '10.0.1.12:8080', '10.0.1.10:8080']"
      }
    ]
  },
  {
    "id": 90,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "CORS Allowed Origin Validator",
    "statement": "Check if an incoming HTTP Origin header is in the allowed whitelist (support exact domain and wildcard '*').",
    "hint": "Check if '*' in whitelist or origin in whitelist.",
    "starter_code": "def is_cors_allowed(origin, allowed_origins):\n    if \"*\" in allowed_origins:\n        return True\n    return origin in allowed_origins\n\nwhitelist = [\"https://mycompany.com\", \"https://staging.mycompany.com\"]\nprint(is_cors_allowed(\"https://mycompany.com\", whitelist))\nprint(is_cors_allowed(\"https://malicious-site.com\", whitelist))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 91,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "Fail2Ban Repeated Failed Login Ban Filter",
    "statement": "Given a list of authentication attempts (ip, success=True/False), ban any IP that has 3 or more failed attempts.",
    "hint": "Count consecutive or total failed attempts per IP and return banned list.",
    "starter_code": "from collections import defaultdict\n\ndef identify_banned_ips(auth_events, max_failures=3):\n    failures = defaultdict(int)\n    for event in auth_events:\n        ip, success = event[\"ip\"], event[\"success\"]\n        if not success:\n            failures[ip] += 1\n    return sorted([ip for ip, cnt in failures.items() if cnt >= max_failures])\n\nevents = [\n    {\"ip\": \"1.2.3.4\", \"success\": False},\n    {\"ip\": \"1.2.3.4\", \"success\": False},\n    {\"ip\": \"5.6.7.8\", \"success\": False},\n    {\"ip\": \"1.2.3.4\", \"success\": False}\n]\nprint(identify_banned_ips(events))",
    "test_cases": [
      {
        "input": "",
        "expected": "['1.2.3.4']"
      }
    ]
  },
  {
    "id": 92,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "Prometheus PromQL Alert Rule Generator",
    "statement": "Construct a standard Prometheus alert rule block with alert name, expression, for duration, and severity label.",
    "hint": "Format YAML-like Prometheus alert rule dictionary.",
    "starter_code": "def create_promql_alert(alert_name, expr, for_duration=\"5m\", severity=\"critical\"):\n    return {\n        \"alert\": alert_name,\n        \"expr\": expr,\n        \"for\": for_duration,\n        \"labels\": {\"severity\": severity},\n        \"annotations\": {\"summary\": f\"Instance alert for {alert_name}\"}\n    }\n\nprint(create_promql_alert(\"HighCPUUsage\", \"node_cpu_utilization > 90\")[\"alert\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "HighCPUUsage"
      }
    ]
  },
  {
    "id": 93,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Hard",
    "title": "Distributed Tracing Traceparent Header Parser",
    "statement": "Parse W3C Trace Context 'traceparent' header (00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01) into version, trace_id, parent_id, flags.",
    "hint": "Split by '-' into 4 parts and validate hex lengths (trace_id 32 chars, parent_id 16 chars).",
    "starter_code": "def parse_traceparent(header_val):\n    parts = header_val.strip().split(\"-\")\n    if len(parts) == 4:\n        return {\n            \"version\": parts[0],\n            \"trace_id\": parts[1],\n            \"parent_id\": parts[2],\n            \"trace_flags\": parts[3]\n        }\n    return {}\n\ntp = \"00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01\"\nprint(parse_traceparent(tp)[\"trace_id\"])",
    "test_cases": [
      {
        "input": "",
        "expected": "4bf92f3577b34da6a3ce929d0e0e4736"
      }
    ]
  },
  {
    "id": 94,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "Grafana Dashboard Panel Sizer",
    "statement": "Calculate gridPos coordinates (x, y, w, h) for a standard 2-column Grafana panel layout (width 12 per panel in a 24-column grid).",
    "hint": "x = (index % 2) * 12, y = (index // 2) * height, w = 12, h = height.",
    "starter_code": "def calculate_grafana_gridpos(panel_index, height=8):\n    return {\n        \"x\": (panel_index % 2) * 12,\n        \"y\": (panel_index // 2) * height,\n        \"w\": 12,\n        \"h\": height\n    }\n\nprint(calculate_grafana_gridpos(0))\nprint(calculate_grafana_gridpos(1))\nprint(calculate_grafana_gridpos(2))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'x': 0, 'y': 0, 'w': 12, 'h': 8}\n{'x': 12, 'y': 0, 'w': 12, 'h': 8}\n{'x': 0, 'y': 8, 'w': 12, 'h': 8}"
      }
    ]
  },
  {
    "id": 95,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "SSL TLS 1.3 Insecure Cipher Suite Filter",
    "statement": "Audit cipher suites: reject insecure DES, 3DES, RC4, or MD5 ciphers; keep only modern secure ciphers (e.g. AES-GCM, CHACHA20).",
    "hint": "Filter out any cipher containing 'RC4', 'DES', 'MD5', or 'NULL'.",
    "starter_code": "def filter_secure_ciphers(ciphers):\n    insecure_tokens = [\"RC4\", \"DES\", \"MD5\", \"NULL\", \"CBC\"]\n    secure = []\n    for c in ciphers:\n        if not any(token in c.upper() for token in insecure_tokens):\n            secure.append(c)\n    return secure\n\nlist_ciphers = [\n    \"TLS_AES_256_GCM_SHA384\",\n    \"TLS_CHACHA20_POLY1305_SHA256\",\n    \"SSL_RSA_WITH_RC4_128_MD5\",\n    \"TLS_RSA_WITH_3DES_EDE_CBC_SHA\"\n]\nprint(filter_secure_ciphers(list_ciphers))",
    "test_cases": [
      {
        "input": "",
        "expected": "['TLS_AES_256_GCM_SHA384', 'TLS_CHACHA20_POLY1305_SHA256']"
      }
    ]
  },
  {
    "id": 96,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "DNS Query Record Type Extractor",
    "statement": "Validate that an incoming DNS query type is supported: 'A', 'AAAA', 'CNAME', 'MX', 'TXT', or 'NS'.",
    "hint": "Check membership in supported DNS record types set.",
    "starter_code": "def is_supported_dns_record(record_type):\n    allowed = {\"A\", \"AAAA\", \"CNAME\", \"MX\", \"TXT\", \"NS\", \"PTR\"}\n    return record_type.strip().upper() in allowed\n\nprint(is_supported_dns_record(\"A\"))\nprint(is_supported_dns_record(\"INVALID_TYPE\"))",
    "test_cases": [
      {
        "input": "",
        "expected": "True\nFalse"
      }
    ]
  },
  {
    "id": 97,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Hard",
    "title": "Incident MTTR (Mean Time to Resolution) Calculator",
    "statement": "Given a list of resolved incidents with start and resolution timestamps in minutes, calculate the MTTR.",
    "hint": "Sum durations (resolution - start) and divide by number of incidents. Round to 1 decimal.",
    "starter_code": "def calculate_mttr(incidents):\n    if not incidents:\n        return 0.0\n    durations = [inc[\"resolved_at\"] - inc[\"started_at\"] for inc in incidents]\n    return round(sum(durations) / float(len(durations)), 1)\n\nincidents_data = [\n    {\"started_at\": 100, \"resolved_at\": 145},\n    {\"started_at\": 300, \"resolved_at\": 320},\n    {\"started_at\": 500, \"resolved_at\": 555}\n]\nprint(calculate_mttr(incidents_data))",
    "test_cases": [
      {
        "input": "",
        "expected": "40.0"
      }
    ]
  },
  {
    "id": 98,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Medium",
    "title": "Loki LogQL Error Filter Stream Parser",
    "statement": "Simulate a basic LogQL query: given log lines and filter '{app=\"payments\"} |= \"error\"', return matching lines.",
    "hint": "Case-insensitive substring search for error keyword in logs belonging to the target app.",
    "starter_code": "def filter_logql_stream(log_stream, keyword=\"error\"):\n    return [l for l in log_stream if keyword.lower() in l.lower()]\n\nlogs = [\n    \"2026-10-27T10:00:00Z [info] Payment service healthy\",\n    \"2026-10-27T10:00:02Z [ERROR] Failed to charge credit card: timeout\",\n    \"2026-10-27T10:00:05Z [info] Refund processed\"\n]\nprint(len(filter_logql_stream(logs, \"error\")))",
    "test_cases": [
      {
        "input": "",
        "expected": "1"
      }
    ]
  },
  {
    "id": 99,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Easy",
    "title": "HTTP Security Headers Validator",
    "statement": "Audit response headers: check if 'Strict-Transport-Security' (HSTS) and 'X-Content-Type-Options' are present.",
    "hint": "Check key presence in headers dictionary (case-insensitive).",
    "starter_code": "def validate_security_headers(headers):\n    lower_keys = {k.lower(): v for k, v in headers.items()}\n    has_hsts = \"strict-transport-security\" in lower_keys\n    has_nosniff = lower_keys.get(\"x-content-type-options\", \"\").lower() == \"nosniff\"\n    return has_hsts and has_nosniff\n\ngood_headers = {\n    \"Strict-Transport-Security\": \"max-age=31536000; includeSubDomains\",\n    \"X-Content-Type-Options\": \"nosniff\"\n}\nprint(validate_security_headers(good_headers))",
    "test_cases": [
      {
        "input": "",
        "expected": "True"
      }
    ]
  },
  {
    "id": 100,
    "category": "sre_observability",
    "category_name": "SRE & Observability",
    "difficulty": "Hard",
    "title": "Blameless Postmortem Timeline Sorter & Auditor",
    "statement": "Sort incident timeline entries chronologically, verify detection occurred before resolution, and format incident report.",
    "hint": "Sort timeline by timestamp and return structured postmortem summary.",
    "starter_code": "def format_postmortem_timeline(events):\n    sorted_events = sorted(events, key=lambda x: x[\"timestamp\"])\n    is_valid = True\n    detect_time = None\n    resolve_time = None\n    for e in sorted_events:\n        if e[\"type\"] == \"DETECTION\":\n            detect_time = e[\"timestamp\"]\n        elif e[\"type\"] == \"RESOLUTION\":\n            resolve_time = e[\"timestamp\"]\n    if detect_time and resolve_time and detect_time > resolve_time:\n        is_valid = False\n    return {\n        \"valid_timeline\": is_valid,\n        \"event_count\": len(sorted_events),\n        \"first_event\": sorted_events[0][\"type\"] if sorted_events else None,\n        \"last_event\": sorted_events[-1][\"type\"] if sorted_events else None\n    }\n\ntimeline = [\n    {\"timestamp\": 12, \"type\": \"RESOLUTION\"},\n    {\"timestamp\": 2, \"type\": \"INCIDENT_START\"},\n    {\"timestamp\": 5, \"type\": \"DETECTION\"}\n]\nprint(format_postmortem_timeline(timeline))",
    "test_cases": [
      {
        "input": "",
        "expected": "{'valid_timeline': True, 'event_count': 3, 'first_event': 'INCIDENT_START', 'last_event': 'RESOLUTION'}"
      }
    ]
  }
];
